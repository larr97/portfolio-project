import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
// Bootstrap JavaScript plugins
import 'bootstrap/js/dist/carousel';

/**
 * Starts the Angular application in the browser using {@link App} as the
 * root component and `appConfig` for application configuration.
 *
 * Logs bootstrap errors to the browser console.
 */
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));