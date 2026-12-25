// Sirve la guía en https://TU-DOMINIO/rtk-internet-jedis/ leyendo los archivos de este repo público.
// Ruta del Worker: TU-DOMINIO/rtk-internet-jedis*  (el resto de la web no pasa por aquí).
const BASE = '/rtk-internet-jedis';
const REPO = 'https://raw.githubusercontent.com/Oneknobmedia/guia-html-de-caveman-y-rtk/main/';
const FILES = {
  'index.html': 'text/html; charset=utf-8',
  'og.jpg': 'image/jpeg',
  'assets/internet-jedis-logo.webp': 'image/webp',
  'assets/internet-jedis-isotipo.webp': 'image/webp',
  'assets/one-knob-white.svg': 'image/svg+xml',
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    // Otra ruta que solo empieza igual, como /rtk-internet-jedis-2: sigue a la web original.
    if (url.pathname !== BASE && !url.pathname.startsWith(BASE + '/')) return fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    // La barra final hace falta para que carguen los logos.
    if (url.pathname === BASE) return Response.redirect(url.origin + BASE + '/' + url.search, 301);

    const file = url.pathname.slice(BASE.length + 1) || 'index.html';
    if (!Object.hasOwn(FILES, file)) return new Response('No encontrado', { status: 404 });

    // Un cambio en main aparece en unos 5 minutos.
    const res = await fetch(REPO + file, { cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 300, '400-599': 0 } } });
    if (!res.ok) return new Response('La guía no está disponible. Prueba de nuevo en un minuto.', { status: 502, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    return new Response(request.method === 'HEAD' ? null : res.body, {
      headers: { 'content-type': FILES[file], 'cache-control': 'public, max-age=300', 'x-content-type-options': 'nosniff' },
    });
  },
};
