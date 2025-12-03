import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product, UpdateProduct } from '../models/product.model';
import { Observable } from 'rxjs';
import { environment } from '../../enviroments/enviroment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  create(product: Product, userId: number): Observable<Product> {
    return this.http.post<Product>(`${this.api}/user/${userId}`, product);
  }

  update(id: number, userId: number, dto: UpdateProduct): Observable<Product> {
    return this.http.patch<Product>(`${this.api}/${id}/user/${userId}`, dto);
  }

  delete(id: number, userId: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}/user/${userId}`);
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.api}/${id}`);
  }

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.api}/getAll`);
  }

  getAllLogs(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/logs/user/${userId}`);
  }
  

}
