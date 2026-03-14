import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  if (token) {
    const clonedReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    return next(clonedReq);
  }

  return next(req);
};
/*
¿Por qué HttpInterceptorFn y no una clase? En Angular 17+ los interceptores 
son funciones simples en vez de clases que implementan una interfaz. Es más 
limpio y funciona perfectamente con componentes standalone. El resultado es
 el mismo: intercepta todos los requests HTTP.


¿Por qué clonamos el request? Porque los objetos HttpRequest son inmutables en 
Angular. No puedes modificarlos directamente, debes crear una copia con los
 cambios. req.clone() hace exactamente eso, crea una copia con el header
  Authorization agregado.

*/