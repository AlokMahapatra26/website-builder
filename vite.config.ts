import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';

// Local Cloudflare KV Storage simulator for local development (npm run dev)
// Saves users and sites to .local-kv-store.json
function localCloudflareKvPlugin(): Plugin {
  const storeFilePath = path.resolve(__dirname, '.local-kv-store.json');

  function getStore(): Record<string, any> {
    try {
      if (fs.existsSync(storeFilePath)) {
        return JSON.parse(fs.readFileSync(storeFilePath, 'utf-8'));
      }
    } catch {}
    return {};
  }

  function saveStore(data: Record<string, any>) {
    try {
      fs.writeFileSync(storeFilePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch {}
  }

  function hashPassword(password: string): string {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256').toString('hex');
    return `${salt}:${hash}`;
  }

  function verifyPassword(password: string, storedHash: string): boolean {
    try {
      const [salt, origHash] = storedHash.split(':');
      const hash = crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256').toString('hex');
      return hash === origHash;
    } catch {
      return false;
    }
  }

  function readBody(req: any): Promise<any> {
    return new Promise((resolve) => {
      let body = '';
      req.on('data', (chunk: any) => (body += chunk));
      req.on('end', () => {
        try {
          resolve(body ? JSON.parse(body) : {});
        } catch {
          resolve({});
        }
      });
    });
  }

  return {
    name: 'local-cloudflare-kv-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url || '';

        // Only intercept /api/
        if (!url.startsWith('/api/')) {
          return next();
        }

        res.setHeader('Content-Type', 'application/json');

        // 1. POST /api/auth/register
        if (url === '/api/auth/register' && req.method === 'POST') {
          const body = await readBody(req);
          const email = (body.email || '').trim().toLowerCase();
          const password = body.password || '';
          const name = (body.name || '').trim();

          if (!email || !email.includes('@')) {
            res.statusCode = 400;
            return res.end(JSON.stringify({ error: 'Valid email is required' }));
          }
          if (!password || password.length < 6) {
            res.statusCode = 400;
            return res.end(JSON.stringify({ error: 'Password must be at least 6 characters' }));
          }

          const store = getStore();
          if (store[`user:${email}`]) {
            res.statusCode = 409;
            return res.end(JSON.stringify({ error: 'An account with this email already exists' }));
          }

          const userId = `usr_${crypto.randomUUID()}`;
          const token = `tk_${crypto.randomBytes(24).toString('hex')}`;
          const now = new Date().toISOString();

          store[`user:${email}`] = {
            id: userId,
            name: name || email.split('@')[0],
            email,
            passwordHash: hashPassword(password),
            createdAt: now,
            siteIds: [],
          };

          store[`session:${token}`] = {
            userId,
            email,
            createdAt: now,
          };

          saveStore(store);

          res.statusCode = 200;
          return res.end(
            JSON.stringify({
              success: true,
              token,
              user: { id: userId, name: name || email.split('@')[0], email },
            })
          );
        }

        // 2. POST /api/auth/login
        if (url === '/api/auth/login' && req.method === 'POST') {
          const body = await readBody(req);
          const email = (body.email || '').trim().toLowerCase();
          const password = body.password || '';

          const store = getStore();
          const user = store[`user:${email}`];

          if (!user || !verifyPassword(password, user.passwordHash)) {
            res.statusCode = 401;
            return res.end(JSON.stringify({ error: 'Invalid email or password' }));
          }

          const token = `tk_${crypto.randomBytes(24).toString('hex')}`;
          store[`session:${token}`] = {
            userId: user.id,
            email: user.email,
            createdAt: new Date().toISOString(),
          };
          saveStore(store);

          res.statusCode = 200;
          return res.end(
            JSON.stringify({
              success: true,
              token,
              user: { id: user.id, name: user.name, email: user.email },
            })
          );
        }

        // 3. GET /api/auth/me
        if (url === '/api/auth/me' && req.method === 'GET') {
          const authHeader = req.headers['authorization'] || '';
          const token = String(authHeader).replace(/^Bearer\s+/i, '').trim();

          const store = getStore();
          const session = store[`session:${token}`];

          if (!session) {
            res.statusCode = 401;
            return res.end(JSON.stringify({ error: 'Unauthorized or session expired' }));
          }

          const user = store[`user:${session.email}`];
          if (!user) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ error: 'User not found' }));
          }

          res.statusCode = 200;
          return res.end(
            JSON.stringify({
              authenticated: true,
              user: {
                id: user.id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt,
              },
              siteIds: user.siteIds || [],
            })
          );
        }

        // 3b. PATCH /api/auth/me (Update profile name / password)
        if (url === '/api/auth/me' && req.method === 'PATCH') {
          const authHeader = req.headers['authorization'] || '';
          const token = String(authHeader).replace(/^Bearer\s+/i, '').trim();

          const store = getStore();
          const session = store[`session:${token}`];

          if (!session) {
            res.statusCode = 401;
            return res.end(JSON.stringify({ error: 'Unauthorized or session expired' }));
          }

          const user = store[`user:${session.email}`];
          if (!user) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ error: 'User not found' }));
          }

          const body = await readBody(req);
          if (body.name && body.name.trim()) {
            user.name = body.name.trim();
          }

          if (body.newPassword) {
            if (!body.currentPassword) {
              res.statusCode = 400;
              return res.end(JSON.stringify({ error: 'Current password is required' }));
            }
            if (!verifyPassword(body.currentPassword, user.passwordHash)) {
              res.statusCode = 401;
              return res.end(JSON.stringify({ error: 'Current password is incorrect' }));
            }
            user.passwordHash = hashPassword(body.newPassword);
          }

          saveStore(store);

          res.statusCode = 200;
          return res.end(
            JSON.stringify({
              success: true,
              user: {
                id: user.id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt,
              },
            })
          );
        }

        // 4. POST /api/auth/logout
        if (url === '/api/auth/logout' && req.method === 'POST') {
          const authHeader = req.headers['authorization'] || '';
          const token = String(authHeader).replace(/^Bearer\s+/i, '').trim();

          const store = getStore();
          delete store[`session:${token}`];
          saveStore(store);

          res.statusCode = 200;
          return res.end(JSON.stringify({ success: true, message: 'Logged out' }));
        }

        // 5. POST /api/sites
        if (url === '/api/sites' && req.method === 'POST') {
          const authHeader = req.headers['authorization'] || '';
          const token = String(authHeader).replace(/^Bearer\s+/i, '').trim();
          const body = await readBody(req);

          const store = getStore();
          const session = store[`session:${token}`];

          const rawSlug = body.slug || body.config?.brand?.shortName || body.name || 'site';
          const slug = rawSlug
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') || 'site';

          let siteId = body.siteId;

          // Deduplicate: If siteId not provided, check if user already has a site with this slug or name
          if (!siteId && session && store[`user:${session.email}`]) {
            const user = store[`user:${session.email}`];
            for (const existingId of user.siteIds || []) {
              const ex = store[`site:${existingId}`];
              if (ex && (ex.slug === slug || ex.name === (body.name || 'Website'))) {
                siteId = existingId;
                break;
              }
            }
          }

          if (!siteId) {
            siteId = `site_${crypto.randomUUID()}`;
          }

          const now = new Date().toISOString();
          const isPublished = body.isPublished !== undefined ? body.isPublished : true;

          const siteRecord = {
            id: siteId,
            userId: session ? session.userId : 'guest',
            name: body.name || 'Website',
            slug,
            isPublished,
            publishedAt: isPublished ? now : undefined,
            config: body.config,
            updatedAt: now,
          };

          store[`site:${siteId}`] = siteRecord;
          store[`slug:${slug}`] = siteId;

          if (session && store[`user:${session.email}`]) {
            const user = store[`user:${session.email}`];
            if (!user.siteIds) user.siteIds = [];
            if (!user.siteIds.includes(siteId)) {
              user.siteIds.push(siteId);
            }
          }

          saveStore(store);

          res.statusCode = 200;
          return res.end(
            JSON.stringify({
              success: true,
              message: 'Saved to local Cloudflare KV store',
              siteId,
              site: siteRecord,
            })
          );
        }

        // 6. GET /api/sites (List user sites or public site query)
        if (url.startsWith('/api/sites') && req.method === 'GET') {
          const parsedUrl = new URL(req.url || '', 'http://localhost:5173');
          const queryId = parsedUrl.searchParams.get('id');
          const querySlug = parsedUrl.searchParams.get('slug');

          const store = getStore();

          // Public single site query
          if (queryId || querySlug) {
            let targetSiteId = queryId;
            if (!targetSiteId && querySlug) {
              const lower = querySlug.toLowerCase();
              targetSiteId = store[`slug:${lower}`] || querySlug;
            }

            // Also check by slug match across sites if direct key not present
            if (!targetSiteId || !store[`site:${targetSiteId}`]) {
              for (const [k, v] of Object.entries(store)) {
                if (k.startsWith('site:') && v && typeof v === 'object') {
                  const s = v as any;
                  if (s.slug === querySlug || s.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-') === querySlug) {
                    targetSiteId = s.id;
                    break;
                  }
                }
              }
            }

            if (targetSiteId && store[`site:${targetSiteId}`]) {
              res.statusCode = 200;
              return res.end(JSON.stringify({ site: store[`site:${targetSiteId}`] }));
            }

            res.statusCode = 404;
            return res.end(JSON.stringify({ error: 'Site not found' }));
          }

          // Authenticated listing
          const authHeader = req.headers['authorization'] || '';
          const token = String(authHeader).replace(/^Bearer\s+/i, '').trim();

          const session = store[`session:${token}`];
          const sites: any[] = [];

          if (session && store[`user:${session.email}`]) {
            const user = store[`user:${session.email}`];
            for (const sId of user.siteIds || []) {
              if (store[`site:${sId}`]) {
                sites.push(store[`site:${sId}`]);
              }
            }
          }

          res.statusCode = 200;
          return res.end(JSON.stringify({ sites }));
        }

        // 6b. PATCH /api/sites (Toggle publish state)
        if (url.startsWith('/api/sites') && req.method === 'PATCH') {
          const authHeader = req.headers['authorization'] || '';
          const token = String(authHeader).replace(/^Bearer\s+/i, '').trim();

          const store = getStore();
          const session = store[`session:${token}`];

          if (!session) {
            res.statusCode = 401;
            return res.end(JSON.stringify({ error: 'Unauthorized' }));
          }

          const body = await readBody(req);
          const site = store[`site:${body.siteId}`];
          if (!site) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ error: 'Site not found' }));
          }

          site.isPublished = body.isPublished;
          if (body.isPublished) {
            site.publishedAt = new Date().toISOString();
          }
          site.updatedAt = new Date().toISOString();
          saveStore(store);

          res.statusCode = 200;
          return res.end(JSON.stringify({ success: true, site }));
        }

        // 7. DELETE /api/sites
        if (url.startsWith('/api/sites') && req.method === 'DELETE') {
          const authHeader = req.headers['authorization'] || '';
          const token = String(authHeader).replace(/^Bearer\s+/i, '').trim();

          const store = getStore();
          const session = store[`session:${token}`];

          if (!session) {
            res.statusCode = 401;
            return res.end(JSON.stringify({ error: 'Unauthorized' }));
          }

          const parsedUrl = new URL(req.url || '', 'http://localhost:5173');
          const siteId = parsedUrl.searchParams.get('id');

          if (!siteId) {
            res.statusCode = 400;
            return res.end(JSON.stringify({ error: 'Missing site ID' }));
          }

          delete store[`site:${siteId}`];
          if (store[`user:${session.email}`]) {
            const user = store[`user:${session.email}`];
            user.siteIds = (user.siteIds || []).filter((id: string) => id !== siteId);
          }
          saveStore(store);

          res.statusCode = 200;
          return res.end(JSON.stringify({ success: true, message: 'Deleted from KV', siteId }));
        }

        next();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), localCloudflareKvPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
