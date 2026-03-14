import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../../core/services/product.service';
import { Product, ProductRequest } from '../../../../core/models/product.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin implements OnInit {

  products: Product[] = [];
  loading = false;
  showForm = false;
  editingId: number | null = null;
  errorMessage = '';
  selectedFiles: File[] = [];

  form: ProductRequest = {
    name: '',
    description: '',
    price: 0,
    stock: 0
  };

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAllProductsAdmin().subscribe({
      next: (products) => {
        this.products = products;
        this.cdr.detectChanges();
      }
    });
}

  onImagesSelected(event: any): void {
    this.selectedFiles = Array.from(event.target.files);
  }

  onSubmit(): void {
    if (this.editingId) {
      this.updateProduct();
    } else {
      this.createProduct();
    }
  }

  createProduct(): void {
    this.loading = true;
    this.errorMessage = '';

    const formData = new FormData();
    formData.append('product', new Blob([JSON.stringify(this.form)], {
      type: 'application/json'
    }));

    this.selectedFiles.forEach(file => {
      formData.append('images', file);
    });

    this.productService.createProduct(formData).subscribe({
      next: () => {
        this.resetForm();
        this.loadProducts();
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Error al crear producto';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  updateProduct(): void {
    if (!this.editingId) return;
    this.loading = true;
    this.errorMessage = '';

    this.productService.updateProduct(this.editingId, this.form).subscribe({
      next: () => {
        this.resetForm();
        this.loadProducts();
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Error al actualizar producto';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  editProduct(product: Product): void {
    this.editingId = product.id;
    this.form = {
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock
    };
    this.showForm = true;
  }

  toggleProduct(id: number): void {
    this.productService.toggleEnabled(id).subscribe({
      next: () => this.loadProducts()
    });
  }

  deleteProduct(id: number): void {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => this.loadProducts()
      });
    }
  }

  resetForm(): void {
    this.form = { name: '', description: '', price: 0, stock: 0 };
    this.editingId = null;
    this.showForm = false;
    this.selectedFiles = [];
    this.errorMessage = '';
  }
}
