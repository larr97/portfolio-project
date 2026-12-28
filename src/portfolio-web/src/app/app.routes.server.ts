import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { ProjectsService } from './core/projects/projects.service';

/**
 * Configures build-time prerendering for the static portfolio application.
 *
 * @remarks
 * Parameterized project routes use the project service's slug list so
 * each available project receives a generated HTML page.
 *
 * @type {ServerRoute[]}
 * @see {@link ServerRoute} for available route configuration options.
 * @see {@link RenderMode} for supported rendering modes.
 */
export const serverRoutes: ServerRoute[] = [
  {
    /** Matches project detail routes and generates one page per known slug. */
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const projectsService = inject(ProjectsService);
      return projectsService.getProjectsSlugs().map(slug => ({ slug }));
    }
  },
  {
    /** Matches all application routes not explicitly defined elsewhere. */
    path: '**',
    /** Use prerender mode to statically generate HTML for all matched routes. */
    renderMode: RenderMode.Prerender
  }
];
