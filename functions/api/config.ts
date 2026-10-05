// Cloudflare Pages Function: /api/config
// Handles loading and saving portal builder configurations

interface Env {
  CONFIG_KV?: KVNamespace;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    // If Cloudflare KV is bound:
    if (context.env.CONFIG_KV) {
      const stored = await context.env.CONFIG_KV.get('default_config');
      if (stored) {
        return new Response(stored, {
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }

    return new Response(JSON.stringify({ status: 'ok', message: 'Ready for Cloudflare deployment' }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const data = await context.request.json();

    if (context.env.CONFIG_KV) {
      await context.env.CONFIG_KV.put('default_config', JSON.stringify(data));
      return new Response(JSON.stringify({ success: true, message: 'Configuration saved to Cloudflare KV' }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: true, message: 'Configuration received', data }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
