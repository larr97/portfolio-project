import { Component, Input } from '@angular/core';

/**
 * Component that provides a reusable UI for displaying image galleries.
 *
 * Uses the Bootstrap Carousel to display project images with navigation controls,
 * indicators, and slide transitions.
 *
 * @export
 * @component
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
   * @type {string[]}
   */
  @Input() media: string[] = [];

  /**
   * Unique identifier assigned to the Bootstrap Carousel.
   * Used to associate the carousel with its navigation controls and indicators.
   *
   * @type {string}
   * @default 'carouselMedia'
   */
  @Input() carouselId = 'carouselMedia';
}