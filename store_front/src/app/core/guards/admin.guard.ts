import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAdmin()) {
    return true;
  }

  router.navigate(['/']);
  return false;
};
/*
¿Qué es un guard? Es una función que decide si una ruta puede activarse o no.
 authGuard verifica que el usuario esté logueado. adminGuard verifica que sea 
 ADMIN. Si no cumple la condición, redirige a otra página.


¿Por qué dos guards separados? Porque hay rutas que requieren solo estar 
logueado y otras que requieren ser admin. Por ejemplo el carrito solo necesita 
authGuard, pero el panel de administración necesita adminGuard.

*/