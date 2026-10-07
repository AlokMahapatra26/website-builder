// Cloudflare Pages Function: POST /api/auth/register
import { Env, UserRecord, SessionRecord } from '../lib/types';
import { hashPassword, generateToken } from '../lib/crypto';

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const kv = context.env.STUDIO_KV || context.env.CONFIG_KV;
    const body = (await context.request.json()) as {
      name?: string;
      email?: string;
      password?: string;
    };

    const name = (body.name || '').trim();
    const email = (body.email || '').trim().toLowerCase();
    const password = body.password || '';

    if (!email || !email.includes('@')) {
      return new Response(JSON.stringify({ error: 'Valid email address is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!password || password.length < 6) {
      return new Response(JSON.stringify({ error: 'Password must be at least 6 characters' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!name) {
      return new Response(JSON.stringify({ error: 'Name is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!kv) {
      // Local dev simulation or unconfigured KV
      const token = generateToken();
      return new Response(
        JSON.stringify({
          success: true,
          token,
          user: { id: 'local_dev_user', name, email },
          message: 'Registered (Local Cloudflare Simulation)',
        }),
        { headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Check if user already exists
    const existing = await kv.get(`user:${email}`);
    if (existing) {
      return new Response(JSON.stringify({ error: 'An account with this email already exists' }), {
        status: 409,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const userId = `usr_${crypto.randomUUID()}`;
    const passwordHash = await hashPassword(password);
    const now = new Date().toISOString();

    const userRecord: UserRecord = {
      id: userId,
      name,
      email,
      passwordHash,
      createdAt: now,
      siteIds: [],
    };

    // Save user record
    await kv.put(`user:${email}`, JSON.stringify(userRecord));
    await kv.put(`uid:${userId}`, email);

    // Create session (30 days expiration)
    const token = generateToken();
    const sessionRecord: SessionRecord = {
      userId,
      email,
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
        user: { id: userId, name, email },
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || 'Registration failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
