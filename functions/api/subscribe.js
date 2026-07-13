// Cloudflare Pages Function — Launch Letter capture.
// TODO (Ty): bind a KV namespace called LAUNCH_LIST in the Pages dashboard,
// or swap the KV block for a fetch() to your ESP (Buttondown, ConvertKit, etc).
export async function onRequestPost({ request, env }) {
  try {
    const { email } = await request.json();
    if (!email || !email.includes('@')) {
      return new Response(JSON.stringify({ ok: false }), { status: 400 });
    }
    if (env.LAUNCH_LIST) {
      await env.LAUNCH_LIST.put(`sub:${email.toLowerCase()}`, new Date().toISOString());
    }
    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 400 });
  }
}
