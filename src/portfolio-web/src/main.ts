import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
// Bootstrap JavaScript plugins
import 'bootstrap/js/dist/carousel';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));