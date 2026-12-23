import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Configures build-time prerendering for the portfolio application.
 *
 * @remarks
 * The wildcard rule applies to all routes. For parameterized routes,
 * Angular needs concrete parameter values at build time to generate
 * the corresponding HTML pages.
 *
 * @type {ServerRoute[]}
 * @see {@link ServerRoute} for available route configuration options.
 * @see {@link RenderMode} for supported rendering modes.
 */
export const serverRoutes: ServerRoute[] = [
  {
    /** Matches all application routes not explicitly defined elsewhere. */
    path: '**',
    /** Use prerender mode to statically generate HTML for all matched routes. */
    renderMode: RenderMode.Prerender
  }
];