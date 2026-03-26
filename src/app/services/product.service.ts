import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';

import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly productsUrl = 'assets/data/products.json';

  private readonly productsRequest$: Observable<Product[]> = this.http
    .get<Product[]>(this.productsUrl)
    .pipe(shareReplay(1));

  constructor(private readonly http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.productsRequest$;
  }

  getProductById(id: number): Observable<Product | undefined> {
    return this.productsRequest$.pipe(
      map((products) => products.find((product) => product.id === id))
    );
  }
}
