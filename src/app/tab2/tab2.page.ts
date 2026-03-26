import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Observable, map } from 'rxjs';

import { CartItem } from '../models/cart-item';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {
  readonly cartItems$: Observable<CartItem[]>;
  readonly total$: Observable<number>;

  constructor(
    private readonly cartService: CartService,
    private readonly alertController: AlertController
  ) {
    this.cartItems$ = this.cartService.cartItems$;
    this.total$ = this.cartItems$.pipe(map((items) => this.cartService.getTotal(items)));
  }

  updateQuantity(productId: number, value: number | null): void {
    const quantity = Number(value ?? 1);
    this.cartService.updateQuantity(productId, Number.isFinite(quantity) ? quantity : 1);
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  clearCart(): void {
    this.cartService.clearCart();
  }

  async checkout(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Compra simulada',
      message: 'Tu compra fue registrada correctamente para la demo.',
      buttons: ['Aceptar'],
    });

    this.cartService.clearCart();
    await alert.present();
  }

}
