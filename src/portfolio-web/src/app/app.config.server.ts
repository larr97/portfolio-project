import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

/**
 * Server-specific Angular application configuration.
 *
 * Enables server-side rendering (SSR) and registers the rendering
 * rules defined in {@link serverRoutes} through {@link withRoutes}.
 *
 * @type {ApplicationConfig}
 * @see {@link provideServerRendering}
 */
const serverConfig: ApplicationConfig = {
  providers: [
    // Enables server-side rendering and attaches custom server routes.
    provideServerRendering(withRoutes(serverRoutes))
  ]
};

/**
 * Application configuration used to bootstrap Angular on the server.
 *
 * Combines the shared providers from {@link appConfig} with the
 * server-side rendering providers from {@link serverConfig}.
 *
 * @see {@link mergeApplicationConfig}
 */
export const config = mergeApplicationConfig(appConfig, serverConfig);