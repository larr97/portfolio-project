import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tech-chip',
  imports: [],
  templateUrl: './tech-chip.html',
  styleUrl: './tech-chip.scss',
})
export class TechChip {
  technology = input.required<string>();
}