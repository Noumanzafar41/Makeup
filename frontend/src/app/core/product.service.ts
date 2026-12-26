import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import {
  Category,
  ProductListResponse,
  ProductPayload,
  ProductResponse
} from './models';

export interface ProductQuery {
  search?: string;
  category?: string;
  sort?: string;
  featured?: boolean;
  trending?: boolean;
  bestseller?: boolean;
  minPrice?: number;
  maxPrice?: number;
  limit?: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  getProducts(query: ProductQuery = {}) {
    let params = new HttpParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    });
    return this.http.get<ProductListResponse>(`${this.apiUrl}/products`, { params });
  }

  getProduct(id: string) {
    return this.http.get<ProductResponse>(`${this.apiUrl}/products/${id}`);
  }

  getByCategory(category: string, query: ProductQuery = {}) {
    let params = new HttpParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    });
    return this.http.get<ProductListResponse>(`${this.apiUrl}/products/category/${category}`, {
      params
    });
  }

  getCategories() {
    return this.http.get<{ categories: Category[] }>(`${this.apiUrl}/categories`);
  }

  createProduct(payload: ProductPayload) {
    return this.http.post<ProductResponse>(`${this.apiUrl}/products`, payload);
  }

  updateProduct(id: string, payload: ProductPayload) {
    return this.http.put<ProductResponse>(`${this.apiUrl}/products/${id}`, payload);
  }

  deleteProduct(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/products/${id}`);
  }
}
