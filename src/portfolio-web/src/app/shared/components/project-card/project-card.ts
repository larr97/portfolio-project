import { Component, input, ChangeDetectionStrategy, inject } from '@angular/core';
import { Project } from '../../../core/projects/project.model';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { TechChip } from '../tech-chip/tech-chip';

/**
 * Displays a project's title, summary, technologies, and media in a card.
 *
 * Supports a reversed layout and lets users navigate to the project
 * detail page or open the project's external URL.
 */
@Component({
  selector: 'app-project-card',
  imports: [MatCardModule, MatChipsModule, MatIconModule, MatButtonModule, TranslatePipe, TechChip],
  templateUrl: './project-card.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './project-card.scss'
})
export class ProjectCard {

  /** Angular router used to navigate to project details. */
  private readonly router = inject(Router);
  
  /**
   * Required signal input containing the project displayed in the card.
   */
  public readonly project = input.required<Project>();

  /**
   * Reverses the card layout when set to `true`.
   *
   * @default false
   */
  public readonly reverseLayout = input(false);

  /**
   * Creates an instance of the ProjectCard component.
   */
  constructor() {}

  /**
   * Navigates to the project detail page at `/projects/:slug`.
   *
   * @param {string} slug - The URL slug of the project to display.
   */
  public navigateToProjectDetail(slug: string): void {
    this.router.navigate(['/projects', slug]);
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