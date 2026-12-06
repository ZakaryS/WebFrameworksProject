import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export class Product {
  _id!: string;
  name!: string;
  cost!: number;
  mass!: number;
  type!: string;
  image!: string;
}

@Injectable({
  providedIn: 'root',
})
export class Products {
  private http = inject(HttpClient);
  private apiURL = 'http://localhost:3000/api';

  public async GetProducts(): Promise<Product[]> {
    const url = `${this.apiURL}/products`;
    return firstValueFrom(this.http.get<Product[]>(url));
  }
}
