import { Component, signal, ChangeDetectionStrategy, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectsService } from '../../../core/projects/projects.service';
import { Project } from '../../../core/projects/project.model';
import { TranslatePipe } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TechChip } from '../../../shared/components/tech-chip/tech-chip';
import { MediaGallery } from '../../../shared/components/media-gallery/media-gallery';

/**
 * Displays details for the project identified by the `slug` route parameter.
 *
 * Retrieves the project from {@link ProjectsService} and stores it in
 * the `currentProject` signal for the template.
 */
@Component({
  selector: 'app-project-detail',
  imports: [TranslatePipe, MatIconModule, MatButtonModule, TechChip, MediaGallery],
  templateUrl: './project-detail.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './project-detail.scss'
})
export class ProjectDetail {

  /**
   * Service used to find a project by its slug.
   * @private
   * @type {ProjectsService}
   */
  private readonly projectsService = inject(ProjectsService);

  /**
   * Active route that provides the project slug.
   * @private
   * @type {ActivatedRoute}
   */  private readonly activatedRoute = inject(ActivatedRoute);
  
  /**
   * Reactive signal holding the currently selected project.
   *
   * Starts as `undefined`. Each time the route parameters change, the signal
   * receives the result of looking up the current `slug`.
   *
   * @private
   * @type {WritableSignal<Project | undefined>}
   */
  private currentProject = signal<Project | undefined>(undefined);
  
  /**
   * Creates an instance of {@link ProjectDetail}.
   *
   * Subscribes to changes in the route parameters and updates
   * the `currentProject` signal whenever the `slug` parameter changes.
   */
  constructor() {
    // Access route parameters
    this.activatedRoute.params.subscribe((params) => {
      this.currentProject.set(this.projectsService.getProjectBySlug(params['slug']));
    });
  }

  /**
   * Retrieves the current project stored in the reactive signal.
   *
   * @returns {Project | undefined} The selected project, or `undefined`
   * before the first lookup or when no project matches the slug.
   */
  public getCurrentProject(): Project | undefined {
    return this.currentProject();
  }

  /**
   * Requests a new browser tab or window for the project URL using `noopener`.
   *
   * @param {string} url - The external URL of the project to open.
   */
  public openProjectUrl(url: string): void {
    window.open(url, '_blank', 'noopener');
  }

}