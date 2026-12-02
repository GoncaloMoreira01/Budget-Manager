import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

fetch('/runtime-config.json', { cache: 'no-store' })
  .then((response) => response.ok ? response.json() : {})
  .catch(() => ({}))
  .then((config: { initialOrigin?: string }) => {
    App.initialOrigin = config.initialOrigin ?? '';
    return bootstrapApplication(App, appConfig);
  })
  .catch((err) => console.error(err));
