import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
// 1. IMPORTA tu componente de producto aquí
import { Product } from './products/components/product/product'; 
import { Form } from './products/components/form/form';
import { LoginComponent } from "./auth/login/login";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-root',
  standalone: true, // Asegúrate de que tenga esta línea
  // 2. AGREGA 'Product' a la lista de imports para que la etiqueta funcione
  imports: [CommonModule, Product, Form, LoginComponent, RouterOutlet], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title: string = 'apppppppp';
  enabled: boolean = false;
  courses: string[] = ['angular', 'react', 'js']; 

  setEnabled(): void {
    this.enabled = !this.enabled; // Forma corta de hacer el toggle
    console.log('Estado cambiado, enabled es:', this.enabled);
  }
}