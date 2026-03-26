import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';

import { Product } from '../models/product';
import { CartService } from '../services/cart.service';
import { ProductService } from '../services/product.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterLink],
})
export class Tab1Page {
  readonly products$: Observable<Product[]>;

  constructor(
    private readonly productService: ProductService,
    private readonly cartService: CartService,
    private readonly toastController: ToastController
  ) {
    this.products$ = this.productService.getProducts();
  }

  async addToCart(product: Product): Promise<void> {
    this.cartService.addToCart(product);

    const toast = await this.toastController.create({
      message: `${product.name} agregado al carrito`,
      duration: 1500,
      color: 'success',
      position: 'bottom',
    });

    await toast.present();
  }
}