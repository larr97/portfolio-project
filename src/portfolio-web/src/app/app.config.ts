import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient, withXhr, HttpClient } from '@angular/common/http';
import { provideTranslateService, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideRouter, TitleStrategy } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay, withNoIncrementalHydration } from '@angular/platform-browser';
import { TranslateTitleStrategy } from './core/language/translate-title-strategy.service';

/**
 * Creates an HTTP loader for translation files under `./i18n/`.
 *
 * @param {HttpClient} http - Angular HTTP client used to fetch translations.
 * @returns {TranslateHttpLoader} A loader configured to request `./i18n/<lang>.json`.
 */
const httpLoaderFactory: (http: HttpClient) => TranslateHttpLoader = (http: HttpClient) =>
    new TranslateHttpLoader(http, './i18n/', '.json');

/**
 * Configures the application providers for the portfolio.
 *
 * Registers global browser error listeners, enables Zone.js event
 * coalescing and configures HTTP requests to use XMLHttpRequest.
 * Uses {@link httpLoaderFactory} to load translations and
 * {@link TranslateTitleStrategy} to translate route titles.
 *
 * @remarks
 * Client hydration reuses server-rendered content with event replay
 * enabled and incremental hydration disabled.
 *
 * @type {ApplicationConfig}
 * @see {@link provideTranslateService} - Provides translation support.
 * @see {@link provideClientHydration} - Enables client-side hydration after SSR.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    // Global browser error listener setup
    provideBrowserGlobalErrorListeners(),
    // Optimised change detection with event coalescing
    provideZoneChangeDetection({ eventCoalescing: true }),
    // HTTP client provider for API and translation requests
    provideHttpClient(withXhr()),
    // Translation service setup using ngx-translate and HTTP loader
    provideTranslateService({
      loader: {
        provide: TranslateLoader,
        useFactory: httpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    // Routing configuration
    provideRouter(routes),
    // Use custom title strategy that applies translated page titles
    { provide: TitleStrategy, useClass: TranslateTitleStrategy },
    // Enable client-side hydration with event replay (SSR support)
    provideClientHydration(withEventReplay(), withNoIncrementalHydration())
  ]
};