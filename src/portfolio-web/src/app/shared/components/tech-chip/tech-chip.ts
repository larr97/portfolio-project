import { Component, input } from '@angular/core';

/**
 * Component that provides a reusable UI for displaying technology labels.
 *
 * Displays project technologies using a consistent chip style throughout the application.
 *
 * @export
 * @component
 */
@Component({
  selector: 'app-tech-chip',
  imports: [],
  templateUrl: './tech-chip.html',
  styleUrl: './tech-chip.scss',
})
export class TechChip {
  /**
   * Name of the technology displayed inside the chip.
   *
   * @type {InputSignal<string>}
   * @required
   */
  technology = input.required<string>();
}