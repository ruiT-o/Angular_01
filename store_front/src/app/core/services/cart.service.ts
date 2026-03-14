import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  cart$ = this.cartSubject.asObservable();

  addToCart(product: Product): void {
    const cart = this.cartSubject.value;
    const image = product.images.length > 0 ? product.images[0].url : '';

    const existing = cart.find(item => item.product.id === product.id);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          image: image
        },
        quantity: 1
      });
    }

    this.saveCart(cart);
  }

  removeFromCart(productId: number): void {
    const cart = this.cartSubject.value.filter(
      item => item.product.id !== productId
    );
    this.saveCart(cart);
  }

  updateQuantity(productId: number, quantity: number): void {
    const cart = this.cartSubject.value;
    const item = cart.find(item => item.product.id === productId);
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeFromCart(productId);
        return;
      }
    }
    this.saveCart(cart);
  }

  clearCart(): void {
    this.saveCart([]);
  }

  getTotal(): number {
    return this.cartSubject.value.reduce(
      (total, item) => total + item.product.price * item.quantity, 0
    );
  }

  getItemCount(): number {
    return this.cartSubject.value.reduce(
      (count, item) => count + item.quantity, 0
    );
  }

  generateWhatsAppMessage(whatsappNumber: string): string {
    const cart = this.cartSubject.value;
    let message = '¡Hola! Me interesa comprar:\n\n';

    cart.forEach(item => {
      message += `• ${item.product.name} x${item.quantity} - S/. ${(item.product.price * item.quantity).toFixed(2)}\n`;
    });

    message += `\n*Total: S/. ${this.getTotal().toFixed(2)}*`;

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  private saveCart(cart: CartItem[]): void {
    localStorage.setItem('cart', JSON.stringify(cart));
    this.cartSubject.next([...cart]);
  }

  private loadCart(): CartItem[] {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  }
}
/*¿Por qué el carrito en localStorage y no en BD? Porque usuarios anónimos
 también pueden agregar al carrito sin estar registrados. localStorage persiste
  entre sesiones y no requiere autenticación.


¿Qué hace generateWhatsAppMessage? Construye el mensaje automático con todos
 los productos del carrito y genera la URL de WhatsApp con ese mensaje}
  codificado. El usuario solo hace click y se abre WhatsApp con el pedido listo.

*/