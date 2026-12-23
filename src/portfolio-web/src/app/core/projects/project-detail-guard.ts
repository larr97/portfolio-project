import { CanActivateFn, ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { inject } from '@angular/core';
import { ProjectsService } from './projects.service';

/**
 * Controls navigation to the Project Detail route (`/projects/:slug`).
 *
 * Checks the `slug` route parameter against the project slugs returned
 * by {@link ProjectsService}.
 *
 * @param {ActivatedRouteSnapshot} route - Route snapshot containing the requested slug.
 * @returns {boolean | UrlTree} Returns `true` if the slug matches an available project.
 * If the slug is missing, empty, or unknown, returns a {@link UrlTree} that
 * redirects to `/projects`.
 */
export const projectDetailGuard: CanActivateFn = ( route: ActivatedRouteSnapshot ): boolean | UrlTree => {
  const projectsService = inject(ProjectsService);
  const router = inject(Router);

  const projectSlug = route.paramMap.get('slug');
  const projectsSlugs = projectsService.getProjectsSlugs();

  if (projectSlug && projectsSlugs.includes(projectSlug)) {
    return true; // allow navigation
  }

  // redirect instead of returning false
  return router.createUrlTree(['/projects']);
};