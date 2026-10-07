// Cloudflare Pages Function: POST /api/auth/login
import { Env, UserRecord, SessionRecord } from '../lib/types';
import { verifyPassword, generateToken } from '../lib/crypto';

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const kv = context.env.STUDIO_KV || context.env.CONFIG_KV;
    const body = (await context.request.json()) as {
      email?: string;
      password?: string;
    };

    const email = (body.email || '').trim().toLowerCase();
    const password = body.password || '';

    if (!email || !password) {
      return new Response(JSON.stringify({ error: 'Email and password are required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!kv) {
      // Local dev simulation
      const token = generateToken();
      return new Response(
        JSON.stringify({
          success: true,
          token,
          user: { id: 'local_dev_user', name: email.split('@')[0], email },
          message: 'Signed in (Local Cloudflare Simulation)',
        }),
        { headers: { 'Content-Type': 'application/json' } }
      );
    }

    const userDataStr = await kv.get(`user:${email}`);
    if (!userDataStr) {
      return new Response(JSON.stringify({ error: 'Invalid email or password' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const user: UserRecord = JSON.parse(userDataStr);
    const isValid = await verifyPassword(password, user.passwordHash);

    if (!isValid) {
      return new Response(JSON.stringify({ error: 'Invalid email or password' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Create session token
    const token = generateToken();
    const now = new Date().toISOString();
    const sessionRecord: SessionRecord = {
      userId: user.id,
      email: user.email,
      createdAt: now,
      expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
    };

    await kv.put(`session:${token}`, JSON.stringify(sessionRecord), {
      expirationTtl: 30 * 24 * 60 * 60,
    });

    return new Response(
      JSON.stringify({
        success: true,
        token,
        user: { id: user.id, name: user.name, email: user.email },
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || 'Login failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
