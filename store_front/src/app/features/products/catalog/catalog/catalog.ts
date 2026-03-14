import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../../core/services/product.service';
import { CartService } from '../../../../core/services/cart.service';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css'
})
export class Catalog implements OnInit {

  products: Product[] = [];
  loading = false;
  searchTerm = '';
  private searchTimeout: any;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
    private cdr: ChangeDetectorRef////esto para los cambios en tiempo real sin interaccion previa
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        //console.log('Productos recibidos:', products); // ← agrega esto
        this.products = products;
        this.loading = false;
        this.cdr.detectChanges(); // ← estooooo
      },
      error: (err) => {
        //console.log('Error:', err); // ← agrega esto
        this.loading = false;
        this.cdr.detectChanges(); // ← estoooooo
      }
    });
  }

  onSearch(): void {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      if (this.searchTerm.trim()) {
        this.productService.searchProducts(this.searchTerm).subscribe({
          next: (products) => this.products = products
        });
      } else {
        this.loadProducts();
      }
    }, 400);
  }
  addedMessage = '';
  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.addedMessage = `✅ ${product.name} agregado al carrito`;
    setTimeout(() => {
      this.addedMessage = '';
      this.cdr.detectChanges();
    }, 2000);
    this.cdr.detectChanges();
}

  viewDetail(id: number): void {
    this.router.navigate(['/products', id]);
  }

  
}
/*
¿Por qué setTimeout en onSearch? Es un patrón llamado debounce. Sin él, cada 
letra que el usuario escribe haría un request al backend. Con el timeout de
 400ms esperamos a que el usuario termine de escribir antes de buscar.
  Más eficiente y mejor experiencia.


¿Qué es @for ... track? Es el nuevo bucle de Angular 17+. Equivale al antiguo
 *ngFor. El track product.id le dice a Angular cómo identificar cada elemento
  para optimizar el renderizado, evitando recrear el DOM innecesariamente.
*/