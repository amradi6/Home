import { bootstrapApplication } from '@angular/platform-browser';
import {provideRouter} from '@angular/router';
import routeConfig from './app/app.routes';
import { App } from './app/app';

bootstrapApplication(App, {
  providers: [provideRouter(routeConfig)],
}).catch((err) => console.error(err));
