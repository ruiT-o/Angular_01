import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
/*
¿Por qué registramos el interceptor aquí? Porque en Angular standalone
 no hay AppModule. El app.config.ts es el equivalente donde registramos 
 los providers globales. withInterceptors([authInterceptor]) le dice a 
 Angular que use nuestro interceptor en todos los requests HTTP.

*/