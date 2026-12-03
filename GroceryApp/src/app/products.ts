import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Products {
  private http = inject(HttpClient);
  private apiURL = 'http://localhost:3000/api';

  public async GetProducts(): Promise<any[]> {
    const url = `${this.apiURL}/products`;
    return firstValueFrom(this.http.get<any[]>(url));
  }
}
