# jocoso.cl

Storefront publico de Jocoso construido con Astro. Presenta el catalogo, detalle de productos, autenticacion, carrito, checkout, cuenta y pedidos.

## Stack

- Astro 6
- TypeScript 6
- Nanostores para estado de carrito, tema y autenticacion
- Vercel adapter
- Sitemap generado con `@astrojs/sitemap`

## Desarrollo

```bash
pnpm install
pnpm dev
```

Variables principales:

- `PUBLIC_API_URL`: URL publica del backend, normalmente `https://backend.jocoso.cl/api/v1`.
- `PUBLIC_GOOGLE_CLIENT_ID`: cliente OAuth de Google para el login.

## Build

```bash
pnpm build
pnpm preview
```

## Indexacion

El sitio publica:

- `/robots.txt`, que permite rastrear contenido publico y bloquea cuenta, checkout, carrito, login y API.
- `/sitemap-index.xml`, generado por `@astrojs/sitemap`.
- Canonical, description, Open Graph y `robots` por pagina.

Las paginas privadas y estados de pago usan `noindex, nofollow`. Las paginas de inicio, catalogo y producto son indexables.

## Estructura

- `src/pages`: rutas publicas y privadas.
- `src/layouts/Base.astro`: metadata, navegacion y estructura comun.
- `src/lib/api.ts`: cliente del backend.
- `src/stores`: estado persistido en `sessionStorage`.
- `public`: favicon, marca e imagenes estaticas.
