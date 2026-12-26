import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/product.service';
import { Category, Product } from '../../core/models';
import { ProductCard } from '../../shared/product-card/product-card';
import { Loader } from '../../shared/loader/loader';

@Component({
  selector: 'app-category',
  imports: [FormsModule, ProductCard, Loader],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class CategoryPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly productsApi = inject(ProductService);

  readonly loading = signal(true);
  readonly error = signal('');
  readonly products = signal<Product[]>([]);
  readonly category = signal<Category | null>(null);

  slug = '';
  search = '';
  sort = 'newest';
  minPrice: number | null = null;
  maxPrice: number | null = null;

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.slug = params.get('slug') || '';
      this.loadCategory();
    });
  }

  loadCategory() {
    this.loading.set(true);
    this.error.set('');
    this.productsApi.getCategories().subscribe({
      next: (res) => {
        const match = res.categories.find((item) => item.slug === this.slug) || null;
        this.category.set(match);
        if (!match) {
          this.error.set('This beauty category could not be found.');
          this.loading.set(false);
          return;
        }
        this.loadProducts();
      },
      error: () => {
        this.error.set('Unable to load this category.');
        this.loading.set(false);
      }
    });
  }

  loadProducts() {
    this.loading.set(true);
    this.productsApi
      .getByCategory(this.slug, {
        search: this.search,
        sort: this.sort,
        minPrice: this.minPrice ?? undefined,
        maxPrice: this.maxPrice ?? undefined
      })
      .subscribe({
        next: (res) => {
          this.products.set(res.products);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Unable to load products in this category.');
          this.loading.set(false);
        }
      });
  }
}
