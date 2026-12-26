import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { ProductService } from '../../core/product.service';
import { ContentService } from '../../core/content.service';
import { Category, Product } from '../../core/models';
import { ProductCard } from '../../shared/product-card/product-card';
import { Loader } from '../../shared/loader/loader';

@Component({
  selector: 'app-home',
  imports: [RouterLink, FormsModule, ProductCard, Loader],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  private readonly productsApi = inject(ProductService);
  private readonly content = inject(ContentService);

  readonly loading = signal(true);
  readonly error = signal('');
  readonly featured = signal<Product[]>([]);
  readonly trending = signal<Product[]>([]);
  readonly bestsellers = signal<Product[]>([]);
  readonly foundations = signal<Product[]>([]);
  readonly lipsticks = signal<Product[]>([]);
  readonly eyeshadows = signal<Product[]>([]);
  readonly categories = signal<Category[]>([]);

  email = '';
  newsletterStatus = signal('');
  newsletterError = signal('');
  sending = signal(false);

  ngOnInit() {
    forkJoin({
      featured: this.productsApi.getProducts({ featured: true, limit: 4 }),
      trending: this.productsApi.getProducts({ trending: true, limit: 4 }),
      bestsellers: this.productsApi.getProducts({ bestseller: true, limit: 4 }),
      foundations: this.productsApi.getByCategory('liquid-foundations'),
      lipsticks: this.productsApi.getByCategory('lipsticks'),
      eyeshadows: this.productsApi.getByCategory('eyeshadows'),
      categories: this.productsApi.getCategories()
    }).subscribe({
      next: (res) => {
        this.featured.set(res.featured.products);
        this.trending.set(res.trending.products);
        this.bestsellers.set(res.bestsellers.products);
        this.foundations.set(res.foundations.products.slice(0, 4));
        this.lipsticks.set(res.lipsticks.products.slice(0, 4));
        this.eyeshadows.set(res.eyeshadows.products.slice(0, 4));
        this.categories.set(res.categories.categories);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('We could not load the beauty edit. Please try again shortly.');
        this.loading.set(false);
      }
    });
  }

  subscribe() {
    this.newsletterStatus.set('');
    this.newsletterError.set('');
    this.sending.set(true);
    this.content.subscribe(this.email).subscribe({
      next: (res) => {
        this.newsletterStatus.set(res.message);
        this.email = '';
        this.sending.set(false);
      },
      error: (err) => {
        this.newsletterError.set(err.error?.message || 'Please enter a valid email.');
        this.sending.set(false);
      }
    });
  }
}
