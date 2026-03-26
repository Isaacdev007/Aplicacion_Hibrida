import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { BehaviorSubject, Observable } from 'rxjs';

import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly storageKey = 'store_cart_items';
  private readonly cartItemsSubject = new BehaviorSubject<CartItem[]>([]);

  readonly cartItems$: Observable<CartItem[]> = this.cartItemsSubject.asObservable();

  constructor() {
    void this.restoreCart();
  }

  addToCart(product: Product): void {
    const items = [...this.cartItemsSubject.value];
    const existingIndex = items.findIndex((item) => item.productId === product.id);

    if (existingIndex >= 0) {
      const current = items[existingIndex];
      items[existingIndex] = {
        ...current,
        quantity: current.quantity + 1,
      };
    } else {
      items.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    }

    this.setCart(items);
  }

  removeFromCart(productId: number): void {
    const items = this.cartItemsSubject.value.filter((item) => item.productId !== productId);
    this.setCart(items);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const items = this.cartItemsSubject.value.map((item) =>
      item.productId === productId ? { ...item, quantity } : item
    );

    this.setCart(items);
  }

  clearCart(): void {
    this.setCart([]);
  }

  getTotal(items: CartItem[] = this.cartItemsSubject.value): number {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  private setCart(items: CartItem[]): void {
    this.cartItemsSubject.next(items);
    void this.persistCart(items);
  }

  private async persistCart(items: CartItem[]): Promise<void> {
    await Preferences.set({
      key: this.storageKey,
      value: JSON.stringify(items),
    });
  }

  private async restoreCart(): Promise<void> {
    const { value } = await Preferences.get({ key: this.storageKey });

    if (!value) {
      return;
    }

    try {
      const parsed = JSON.parse(value) as CartItem[];
      this.cartItemsSubject.next(parsed);
    } catch {
      await Preferences.remove({ key: this.storageKey });
    }
  }
}
