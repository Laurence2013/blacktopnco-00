import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Admin dashboard and user-private routes stay client-rendered (CSR)
  {
    path: 'dashboard',
    renderMode: RenderMode.Client,
  },
  {
    path: 'dashboard/**',
    renderMode: RenderMode.Client,
  },
  {
    path: 'cart',
    renderMode: RenderMode.Client,
  },
  {
    path: 'account',
    renderMode: RenderMode.Client,
  },

  // Static landing page is prerendered at build time
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },

  // Public GEO/AEO storefront routes render dynamically on the server (SSR)
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
