import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login';
import { Product} from './products/components/product/product';
import { Form } from './products/components/form/form';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'products', component: Product },
  { path: 'products/form', component: Form },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];