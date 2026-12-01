import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-media-gallery',
  imports: [],
  templateUrl: './media-gallery.html',
  styleUrl: './media-gallery.scss',
})
export class MediaGallery {
  @Input() media: string[] = [];
  @Input() carouselId = 'carouselMedia';
}
