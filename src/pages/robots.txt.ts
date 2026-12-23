// Bots que recolectan contenido para entrenar modelos de IA: no traen compradores
// y recorren todo el catálogo. Los de búsqueda (Googlebot, Bingbot, Claude-SearchBot,
// OAI-SearchBot, PerplexityBot) siguen permitidos por la regla general.
const AI_TRAINING_BOTS = [
  'ClaudeBot',
  'anthropic-ai',
  'GPTBot',
  'CCBot',
  'Bytespider',
  'Google-Extended',
  'Applebot-Extended',
  'meta-externalagent',
];

export function GET(): Response {
  const body = [
    ...AI_TRAINING_BOTS.flatMap((bot) => [`User-agent: ${bot}`, 'Disallow: /', '']),
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /login',
    'Disallow: /carrito',
    'Disallow: /checkout',
    'Disallow: /cuenta',
    '',
    'Sitemap: https://jocoso.cl/sitemap-index.xml',
    'Sitemap: https://jocoso.cl/sitemap-products.xml',
  ].join('\n');

  return new Response(`${body}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
