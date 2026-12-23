import { provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';

/**
 * Bootstraps the Angular application on the server.
 *
 * Registers Zone.js change detection before the providers in `config`
 * and passes the supplied context to {@link bootstrapApplication}.
 *
 * @param {BootstrapContext} context - Bootstrap context containing the server platform.
 * @returns {Promise<ApplicationRef>} Resolves to the application reference for
 * the bootstrapped {@link App} or rejects if initialization fails.
 *
 * @see {@link config} - Server application configuration.
 */
const bootstrap = (context: BootstrapContext) => bootstrapApplication(App, {...config, providers: [provideZoneChangeDetection(), ...config.providers]}, context);

/**
 * Exposes the bootstrap function as the default entry point for server-side rendering.
 */
export default bootstrap;