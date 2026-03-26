import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastController } from '@ionic/angular';

import { Product } from '../models/product';
import { CartService } from '../services/cart.service';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  standalone: false,
})
export class ProductDetailPage implements OnInit {
  product?: Product;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly productService: ProductService,
    private readonly cartService: CartService,
    private readonly toastController: ToastController
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isFinite(id)) {
      return;
    }

    this.productService.getProductById(id).subscribe((product) => {
      this.product = product;
    });
  }

  async addToCart(): Promise<void> {
    if (!this.product) {
      return;
    }

    this.cartService.addToCart(this.product);

    const toast = await this.toastController.create({
      message: `${this.product.name} agregado al carrito`,
      duration: 1500,
      color: 'success',
      position: 'bottom',
    });

    await toast.present();
  }
}
