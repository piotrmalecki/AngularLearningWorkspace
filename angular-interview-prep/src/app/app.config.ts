import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { loggerProviderA, loggerProviderB } from './di/logger.providers';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    // router and some example DI providers
    provideRouter(routes), provideClientHydration(withEventReplay())
  ]
};

// add DI providers to the exported config (keeps the providers list small in the generated file)
appConfig.providers!.push(loggerProviderA, loggerProviderB);
