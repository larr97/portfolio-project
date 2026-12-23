import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Header } from './shared/layout/header/header';
import { RouterOutlet } from '@angular/router';
import { Footer } from './shared/layout/footer/footer';

/**
 * Serves as the root component of the portfolio application.
 *
 * Makes the shared {@link Header} and {@link Footer} available to the
 * template alongside Angular's {@link RouterOutlet} for routed content.
 */
@Component({
  selector: 'app-root',
  imports: [
    Header,
    RouterOutlet,
    Footer
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.scss'
})
export class App {}