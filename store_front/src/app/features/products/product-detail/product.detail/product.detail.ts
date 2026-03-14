import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../../core/services/product.service';
import { CartService } from '../../../../core/services/cart.service';
import { Product } from '../../../../core/models/product.model';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.detail.html',
  styleUrl: './product.detail.css'
})
export class ProductDetail implements OnInit {

  product: Product | null = null;
  loading = false;
  selectedImage = 0;
  whatsappNumber = '';
  addedMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(Number(id));
    }
  }

  loadProduct(id: number): void {
    this.loading = true;
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product);
      this.addedMessage = `✅ ${this.product.name} agregado al carrito`;
      setTimeout(() => {
        this.addedMessage = '';
        this.cdr.detectChanges();
      }, 2000);
      this.cdr.detectChanges();
    }
  }

  contactWhatsApp(): void {
    if (this.product) {
      const message = `¡Hola! Me interesa el producto: ${this.product.name} - S/. ${this.product.price}`;
      const url = `https://wa.me/${environment.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  
}
