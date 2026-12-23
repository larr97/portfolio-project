import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ProjectCard } from '../../shared/components/project-card/project-card';
import { Project } from '../../core/projects/project.model';
import { ProjectsService } from '../../core/projects/projects.service';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { SectionTitle } from '../../shared/components/section-title/section-title';

/**
 * Displays the paginated projects gallery.
 *
 * Retrieves projects from {@link ProjectsService} and displays each
 * project on the current page using {@link ProjectCard}.
 */
@Component({
  selector: 'app-projects',
  imports: [ 
    ProjectCard,
    TranslatePipe,
    MatPaginatorModule,
    SectionTitle
  ],
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './projects.scss'
})
export class Projects {

  /**
   * Service used to retrieve the available projects.
   * @private
   * @type {ProjectsService}
   */  private readonly projectsService = inject(ProjectsService);

  /**
   * Current page index.
   */
  public pageIndex = 0;

  /**
   * Number of projects displayed per page.
   */
  public pageSize = 3;

  /**
   * Creates an instance of the Projects component.
   */
  constructor() {}

  /**
   * Gets the full list of available projects from the service.
   *
   * @returns {Project[]} An array of `Project` objects.
   */
  public getProjectsList(): Project[] {
    return this.projectsService.getProjects();
  }

  /**
   * Gets the projects that should be displayed on the current page.
   *
   * @returns {Project[]} Projects for the current page.
   */
  public getPaginatedProjects(): Project[] {
    const startIndex = this.pageIndex * this.pageSize;
    const endIndex = startIndex + this.pageSize;

    return this.getProjectsList().slice(startIndex, endIndex);
  }

  /**
   * Handles paginator page changes.
   *
   * Updates the current page index and page size.
   *
   * @param {PageEvent} event - Paginator event containing the new page index and page size.
   */
  public onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
  }
  
}