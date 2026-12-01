import { Component, input } from '@angular/core';

/**
 * Component that provides a reusable UI for displaying section headings.
 *
 * Displays a section title using consistent styling throughout the application.
 *
 * @export
 * @component
 */
@Component({
  selector: 'app-section-title',
  imports: [],
  templateUrl: './section-title.html',
  styleUrl: './section-title.scss',
})
export class SectionTitle {
  /**
   * Text displayed as the section heading.
   *
   * @type {InputSignal<string>}
   * @required
   */
  title = input.required<string>();
}