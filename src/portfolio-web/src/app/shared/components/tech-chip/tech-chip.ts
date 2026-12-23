import { Component, input } from '@angular/core';

/**
 * Displays a project's technology name in a reusable chip.
 */
@Component({
  selector: 'app-tech-chip',
  imports: [],
  templateUrl: './tech-chip.html',
  styleUrl: './tech-chip.scss',
})
export class TechChip {
  /**
   * Required input signal holding the technology name supplied by the
   * parent component. The chip reflects changes to the bound value.
   *
   * @type {InputSignal<string>}
   */
  technology = input.required<string>();
}