import { Component, input, computed } from '@angular/core';

/**
 * Displays project images in a Bootstrap carousel with navigation controls,
 * indicators, and slide transitions.
 */
@Component({
  selector: 'app-media-gallery',
  imports: [],
  templateUrl: './media-gallery.html',
  styleUrl: './media-gallery.scss',
})
export class MediaGallery {
  /**
   * Array of image paths to be displayed in the carousel.
   *
   * @default []
   */
  public readonly media = input<readonly string[]>([]);

  /**
   * Identifier that links the carousel to its navigation controls and indicators.
   *
   * Assign a distinct ID to each gallery when several appear on the same page.
   *
   * @default 'carouselMedia'
   */
  public readonly carouselId = input('carouselMedia');

  /**
   * CSS selector used by Bootstrap controls and indicators
   * to target the carousel.
   *
   * Derived from the current carousel ID.
   */
  protected readonly carouselTarget = computed(
    () => `#${this.carouselId()}`
  );
}