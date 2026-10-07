// Cloudflare Pages Function: POST /api/auth/logout
import { Env } from '../lib/types';

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const kv = context.env.STUDIO_KV || context.env.CONFIG_KV;
    const authHeader = context.request.headers.get('Authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();

    if (kv && token) {
      await kv.delete(`session:${token}`);
    }

    return new Response(JSON.stringify({ success: true, message: 'Logged out successfully' }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || 'Logout failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
