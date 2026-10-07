// Cloudflare Pages Function: /api/sites
import { Env, SessionRecord, UserRecord, UserSiteRecord } from '../lib/types';

// Helper to authenticate request
async function getAuthSession(request: Request, kv?: KVNamespace): Promise<SessionRecord | null> {
  const authHeader = request.headers.get('Authorization') || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (!token) return null;

  if (!kv) {
    return {
      userId: 'local_dev_user',
      email: 'local@example.com',
      createdAt: new Date().toISOString(),
      expiresAt: Date.now() + 1000000,
    };
  }

  const sessionStr = await kv.get(`session:${token}`);
  if (!sessionStr) return null;
  return JSON.parse(sessionStr);
}

// GET: List all websites of the user, or fetch a single public site by ID or slug
export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    const kv = context.env.STUDIO_KV || context.env.CONFIG_KV;
    const url = new URL(context.request.url);
    const queryId = url.searchParams.get('id');
    const querySlug = url.searchParams.get('slug');

    // Public / Single Site Fetch:
    if (queryId || querySlug) {
      if (!kv) {
        return new Response(JSON.stringify({ error: 'KV store not bound' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      let targetSiteId = queryId;
      if (!targetSiteId && querySlug) {
        const slugLookup = await kv.get(`slug:${querySlug.toLowerCase()}`);
        targetSiteId = slugLookup || querySlug;
      }

      if (targetSiteId) {
        const siteStr = await kv.get(`site:${targetSiteId}`);
        if (siteStr) {
          const site: UserSiteRecord = JSON.parse(siteStr);
          return new Response(JSON.stringify({ site }), {
            headers: { 'Content-Type': 'application/json' },
          });
        }
      }

      return new Response(JSON.stringify({ error: 'Website not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Authenticated listing:
    const session = await getAuthSession(context.request, kv);
    if (!session) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!kv) {
      return new Response(JSON.stringify({ sites: [] }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const userStr = await kv.get(`user:${session.email}`);
    if (!userStr) {
      return new Response(JSON.stringify({ sites: [] }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const user: UserRecord = JSON.parse(userStr);
    const siteIds = user.siteIds || [];

    const sites: UserSiteRecord[] = [];
    for (const siteId of siteIds) {
      const siteStr = await kv.get(`site:${siteId}`);
      if (siteStr) {
        sites.push(JSON.parse(siteStr));
      }
    }

    return new Response(JSON.stringify({ sites }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || 'Failed to fetch sites' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

// POST: Save or create a website configuration
export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const kv = context.env.STUDIO_KV || context.env.CONFIG_KV;
    const session = await getAuthSession(context.request, kv);

    if (!session) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const body = (await context.request.json()) as {
      siteId?: string;
      name?: string;
      slug?: string;
      isPublished?: boolean;
      config: any;
    };

    if (!body.config) {
      return new Response(JSON.stringify({ error: 'Missing config data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const name = body.name || body.config?.brand?.name || 'My Website';
    const rawSlug = body.slug || body.config?.brand?.shortName || name;
    const slug = rawSlug
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'site';

    let siteId = body.siteId;

    // Deduplicate: If siteId was not sent, check if user already has a site with this slug or name
    if (!siteId && session && kv) {
      const userStr = await kv.get(`user:${session.email}`);
      if (userStr) {
        const user: UserRecord = JSON.parse(userStr);
        for (const existingId of user.siteIds || []) {
          const existingSiteStr = await kv.get(`site:${existingId}`);
          if (existingSiteStr) {
            const ex: UserSiteRecord = JSON.parse(existingSiteStr);
            if (ex.slug === slug || ex.name === name) {
              siteId = existingId;
              break;
            }
          }
        }
      }
    }

    if (!siteId) {
      siteId = `site_${crypto.randomUUID()}`;
    }

    const now = new Date().toISOString();
    const isPublished = body.isPublished !== undefined ? body.isPublished : true;

    // Check existing createdAt
    let createdAt = now;
    if (kv) {
      const existingStr = await kv.get(`site:${siteId}`);
      if (existingStr) {
        try {
          const ex = JSON.parse(existingStr);
          if (ex.createdAt) createdAt = ex.createdAt;
        } catch {}
      }
    }

    const siteRecord: UserSiteRecord = {
      id: siteId,
      userId: session.userId,
      name,
      slug,
      isPublished,
      publishedAt: isPublished ? now : undefined,
      config: body.config,
      createdAt,
      updatedAt: now,
    };

    if (kv) {
      // Save site and slug index
      await kv.put(`site:${siteId}`, JSON.stringify(siteRecord));
      await kv.put(`slug:${slug}`, siteId);

      // Append to user's siteIds if new
      const userStr = await kv.get(`user:${session.email}`);
      if (userStr) {
        const user: UserRecord = JSON.parse(userStr);
        if (!user.siteIds.includes(siteId)) {
          user.siteIds.push(siteId);
          await kv.put(`user:${session.email}`, JSON.stringify(user));
        }
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Saved to Cloudflare KV',
        site: siteRecord,
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || 'Failed to save site' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

// PATCH: Toggle published state
export const onRequestPatch: PagesFunction<Env> = async (context) => {
  try {
    const kv = context.env.STUDIO_KV || context.env.CONFIG_KV;
    const session = await getAuthSession(context.request, kv);

    if (!session) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const body = (await context.request.json()) as {
      siteId: string;
      isPublished: boolean;
    };

    if (!body.siteId) {
      return new Response(JSON.stringify({ error: 'Missing siteId' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (kv) {
      const siteStr = await kv.get(`site:${body.siteId}`);
      if (!siteStr) {
        return new Response(JSON.stringify({ error: 'Site not found' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      const site: UserSiteRecord = JSON.parse(siteStr);
      site.isPublished = body.isPublished;
      if (body.isPublished) {
        site.publishedAt = new Date().toISOString();
      }
      site.updatedAt = new Date().toISOString();

      await kv.put(`site:${body.siteId}`, JSON.stringify(site));
      if (site.slug) {
        await kv.put(`slug:${site.slug}`, site.id);
      }

      return new Response(JSON.stringify({ success: true, site }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || 'Failed to update publish status' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

// DELETE: Remove a website configuration
export const onRequestDelete: PagesFunction<Env> = async (context) => {
  try {
    const kv = context.env.STUDIO_KV || context.env.CONFIG_KV;
    const session = await getAuthSession(context.request, kv);

    if (!session) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const url = new URL(context.request.url);
    const siteId = url.searchParams.get('id');
    if (!siteId) {
      return new Response(JSON.stringify({ error: 'Missing site ID parameter' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (kv) {
      await kv.delete(`site:${siteId}`);

      const userStr = await kv.get(`user:${session.email}`);
      if (userStr) {
        const user: UserRecord = JSON.parse(userStr);
        user.siteIds = (user.siteIds || []).filter((id) => id !== siteId);
        await kv.put(`user:${session.email}`, JSON.stringify(user));
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Site deleted from Cloudflare KV',
        siteId,
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || 'Failed to delete site' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

