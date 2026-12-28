/**
 * Iniciativa VIA — Worker do Dossie de Soberania Informacional e Proveniencia
 * - Serve assets estaticos + rotas limpas (/ , /evidencias , /verificador , /metodologia)
 * - Expoe /api/manifest.json e /manifest.sha256 com headers imutaveis e cabecalhos de seguranca
 * - Opcionalmente serve anexos binarios (prints/PDFs/JSONL) de um bucket R2 (binding EVIDENCIAS_R2)
 * - Sem rastreadores, sem cookies de terceiros, sem telemetria oculta.
 */

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "connect-src 'self'",
    "font-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-ancestors 'none'"
  ].join("; ")
};

function withSecurityHeaders(response, extraHeaders = {}) {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    headers.set(k, v);
  }
  for (const [k, v] of Object.entries(extraHeaders)) {
    headers.set(k, v);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return withSecurityHeaders(
        new Response("Method Not Allowed", { status: 405 }),
        { "Allow": "GET, HEAD" }
      );
    }

    const url = new URL(request.url);
    const path = url.pathname;

    // 1. Anexos opcionais em R2: /anexos/<arquivo>
    if (path.startsWith("/anexos/")) {
      if (!env.EVIDENCIAS_R2) {
        return withSecurityHeaders(
          new Response(JSON.stringify({ erro: "Bucket R2 EVIDENCIAS_R2 nao configurado." }), {
            status: 404,
            headers: { "Content-Type": "application/json; charset=utf-8" }
          })
        );
      }
      const key = decodeURIComponent(path.slice("/anexos/".length));
      if (!key || key.includes("..")) {
        return withSecurityHeaders(new Response("Bad Request", { status: 400 }));
      }
      const obj = await env.EVIDENCIAS_R2.get(key);
      if (!obj) {
        return withSecurityHeaders(new Response("Anexo nao encontrado", { status: 404 }));
      }
      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      headers.set("ETag", obj.httpEtag);
      headers.set("Cache-Control", "public, max-age=3600");
      return withSecurityHeaders(new Response(obj.body, { headers }));
    }

    // 2. Endpoint JSON direto do manifesto de evidencias
    if (path === "/api/manifest.json") {
      const assetReq = new Request(new URL("/data/evidencias.json", url.origin), request);
      const res = await env.ASSETS.fetch(assetReq);
      return withSecurityHeaders(res, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=300"
      });
    }

    // 3. Arquivo texto plano de hashes para auditoria via cli (sha256sum -c)
    if (path === "/manifest.sha256") {
      const assetReq = new Request(new URL("/data/manifest.sha256", url.origin), request);
      const res = await env.ASSETS.fetch(assetReq);
      return withSecurityHeaders(res, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=300"
      });
    }

    // 4. Rotas de SPA/ancora caem no index.html
    const spaRoutes = new Set(["/", "/evidencias", "/verificador", "/metodologia", "/camadas"]);
    if (spaRoutes.has(path)) {
      const indexReq = new Request(new URL("/index.html", url.origin), request);
      const res = await env.ASSETS.fetch(indexReq);
      return withSecurityHeaders(res, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=300"
      });
    }

    // 5. Demais assets estaticos
    const res = await env.ASSETS.fetch(request);
    return withSecurityHeaders(res);
  }
};
