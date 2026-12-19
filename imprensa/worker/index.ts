// PROPOSTO. Nao implantado. Depende de `jose` (instalar com versao fixa) e dos tipos do Workers.
import { createRemoteJWKSet, jwtVerify } from "jose";

interface Env {
  ASSETS: Fetcher;
  TEAM_DOMAIN: string;
  POLICY_AUD: string;
}

let jwks: ReturnType<typeof createRemoteJWKSet> | undefined;

const CABECALHOS: Record<string, string> = {
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "Cache-Control": "private, no-store",
  "Content-Security-Policy":
    "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; " +
    "script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'; frame-ancestors 'none'",
};

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const token = req.headers.get("Cf-Access-Jwt-Assertion");
    if (!token) return new Response("Acesso restrito.", { status: 403 });
    try {
      jwks ??= createRemoteJWKSet(new URL(`${env.TEAM_DOMAIN}/cdn-cgi/access/certs`));
      await jwtVerify(token, jwks, { issuer: env.TEAM_DOMAIN, audience: env.POLICY_AUD });
    } catch {
      return new Response("Acesso restrito.", { status: 403 });
    }
    const res = await env.ASSETS.fetch(req);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(CABECALHOS)) out.headers.set(k, v);
    return out;
  },
};
