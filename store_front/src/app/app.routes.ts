import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/products/catalog/catalog/catalog').then(m => m.Catalog)
  },
  {
    path: 'auth/login',
      loadComponent: () => import('./features/auth/login/login/login').then(m => m.Login) 
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register/register').then(m => m.Register)
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./features/products/product-detail/product.detail/product.detail').then(m => m.ProductDetail)
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart/cart').then(m => m.Cart)
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/products/admin/admin/admin').then(m => m.Admin)
  },
  {
  path: 'auth/oauth2/callback',
  loadComponent: () => import('./features/auth/oauth2-callback/oauth2-callback/oauth2-callback')
    .then(m => m.Oauth2Callback)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
/*
¿Qué es loadComponent con import()? Es lazy loading. Los componentes no se 
cargan todos al inicio, sino cuando el usuario navega a esa ruta. Esto hace
 que la app cargue más rápido inicialmente porque solo descarga el código que 
 necesita en ese momento.


¿Qué hace path: '**'? Es la ruta comodín que captura cualquier URL que no 
coincida con las anteriores. La redirigimos a la página principal en vez de 
mostrar una página en blanco.

*/