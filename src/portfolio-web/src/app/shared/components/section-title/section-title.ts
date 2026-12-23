import { Component, input } from '@angular/core';

/**
 * Displays a section title using consistent styling throughout the application.
 */
@Component({
  selector: 'app-section-title',
  imports: [],
  templateUrl: './section-title.html',
  styleUrl: './section-title.scss',
})
export class SectionTitle {
  /**
   * Required input signal holding the section heading text.
   *
   * Updates when the parent component changes the bound title.
   *
   * @type {InputSignal<string>}
   */
  title = input.required<string>();
}