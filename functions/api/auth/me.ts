// Cloudflare Pages Function: GET /api/auth/me & PATCH /api/auth/me
import { Env, UserRecord, SessionRecord } from '../lib/types';
import { hashPassword, verifyPassword } from '../lib/crypto';

export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    const kv = context.env.STUDIO_KV || context.env.CONFIG_KV;
    const authHeader = context.request.headers.get('Authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();

    if (!token) {
      return new Response(JSON.stringify({ error: 'Unauthorized: Missing token' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!kv) {
      return new Response(
        JSON.stringify({
          authenticated: true,
          user: { id: 'local_dev_user', name: 'Alok', email: 'alok@example.com', createdAt: new Date().toISOString() },
          sites: [],
        }),
        { headers: { 'Content-Type': 'application/json' } }
      );
    }

    const sessionStr = await kv.get(`session:${token}`);
    if (!sessionStr) {
      return new Response(JSON.stringify({ error: 'Session expired or invalid' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const session: SessionRecord = JSON.parse(sessionStr);
    const userStr = await kv.get(`user:${session.email}`);
    if (!userStr) {
      return new Response(JSON.stringify({ error: 'User not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const user: UserRecord = JSON.parse(userStr);

    return new Response(
      JSON.stringify({
        authenticated: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
        },
        siteIds: user.siteIds || [],
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || 'Session verification failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const onRequestPatch: PagesFunction<Env> = async (context) => {
  try {
    const kv = context.env.STUDIO_KV || context.env.CONFIG_KV;
    const authHeader = context.request.headers.get('Authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();

    if (!token) {
      return new Response(JSON.stringify({ error: 'Unauthorized: Missing token' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!kv) {
      return new Response(JSON.stringify({ success: true, message: 'Updated locally' }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const sessionStr = await kv.get(`session:${token}`);
    if (!sessionStr) {
      return new Response(JSON.stringify({ error: 'Session expired or invalid' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const session: SessionRecord = JSON.parse(sessionStr);
    const userStr = await kv.get(`user:${session.email}`);
    if (!userStr) {
      return new Response(JSON.stringify({ error: 'User not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const user: UserRecord = JSON.parse(userStr);
    const body = (await context.request.json()) as {
      name?: string;
      currentPassword?: string;
      newPassword?: string;
    };

    if (body.name && body.name.trim()) {
      user.name = body.name.trim();
    }

    if (body.newPassword) {
      if (!body.currentPassword) {
        return new Response(JSON.stringify({ error: 'Current password is required to set new password' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      const isValid = await verifyPassword(body.currentPassword, user.passwordHash);
      if (!isValid) {
        return new Response(JSON.stringify({ error: 'Current password is incorrect' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      user.passwordHash = await hashPassword(body.newPassword);
    }

    await kv.put(`user:${session.email}`, JSON.stringify(user));

    return new Response(
      JSON.stringify({
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
        },
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || 'Profile update failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

