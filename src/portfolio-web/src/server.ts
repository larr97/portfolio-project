import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

/**
 * Absolute path to the compiled browser distribution folder.
 *
 * Resolves the `browser` directory relative to the server module.
 */
const browserDistFolder = join(import.meta.dirname, '../browser');

/**
 * Express application that serves static assets and forwards remaining
 * requests to Angular.
 */
const app = express();

/**
 * Angular engine that handles requests forwarded by Express.
 *
 * @see {@link AngularNodeAppEngine}
 */
const angularApp = new AngularNodeAppEngine();

/**
 * Example of a REST API route that can be registered before the static
 * file and Angular middleware.
 *
 * @example
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serves static files from the browser distribution folder.
 *
 * Sets a cache lifetime of one year for static responses.
 *
 * @remarks
 * - `index: false` disables automatic index file lookup for directories.
 * - `redirect: false` disables directory redirects.
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Delegates requests that reach this middleware to {@link AngularNodeAppEngine}.
 *
 * Writes the Angular response to the Node.js response or calls `next()`
 * when Angular returns no response. Forwards errors from request handling
 * or response writing to Express through `next(error)`.
 *
 * @param {express.Request} req - Incoming HTTP request.
 * @param {express.Response} res - HTTP response to receive Angular's output.
 * @param {express.NextFunction} next - Continues processing or forwards an error.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Bootstraps and starts the Express server if this file is executed directly.
 *
 * When running in standalone mode (e.g., `node server.mjs`),
 * the server listens on the port specified by the `PORT` environment variable,
 * defaulting to `4000` if none is provided.
 *
 * @example
 * ```bash
 * PORT=8080 node server.mjs
 * ```
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * The Express request handler exported for use by external environments.
 *
 * This function allows the same Express app to be used by:
 * - Angular CLI dev-server (during `ng serve`)
 * - Serverless providers (e.g., Firebase Cloud Functions, Vercel)
 * - Custom Node or hosting environments
 *
 * @see {@link createNodeRequestHandler}
 */
export const reqHandler = createNodeRequestHandler(app);