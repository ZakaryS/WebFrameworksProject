import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Product, Products} from '../products';

@Component({
  imports: [],
  selector: 'app-home-list',
  styleUrl: './home-list.css',
  templateUrl: './home-list.html',
})
export class HomeList implements OnInit {
  private products = inject(Products);
  private cdr = inject(ChangeDetectorRef);

  product: Product[] = [];

  private async GetProducts(): Promise<void> {
    try {
      this.product = await this.products.GetProducts();
      console.log(this.product);
      this.cdr.detectChanges();
    } catch (error) { console.error('Error fetching products:', error); }
  }

  ngOnInit(): void { this.GetProducts(); }
}
