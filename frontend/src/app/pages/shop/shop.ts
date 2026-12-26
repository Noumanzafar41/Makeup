import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/product.service';
import { CATEGORY_LABELS, Product } from '../../core/models';
import { ProductCard } from '../../shared/product-card/product-card';
import { Loader } from '../../shared/loader/loader';

@Component({
  selector: 'app-shop',
  imports: [FormsModule, ProductCard, Loader],
  templateUrl: './shop.html',
  styleUrl: './shop.css'
})
export class Shop implements OnInit {
  private readonly productsApi = inject(ProductService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly loading = signal(true);
  readonly error = signal('');
  readonly products = signal<Product[]>([]);
  readonly categories = Object.entries(CATEGORY_LABELS);

  search = '';
  category = '';
  sort = 'newest';
  minPrice: number | null = null;
  maxPrice: number | null = null;

  ngOnInit() {
    this.route.queryParamMap.subscribe((params) => {
      this.search = params.get('search') || '';
      this.category = params.get('category') || '';
      this.sort = params.get('sort') || 'newest';
      this.load();
    });
  }

  applyFilters() {
    this.router.navigate(['/shop'], {
      queryParams: {
        search: this.search || null,
        category: this.category || null,
        sort: this.sort || null
      }
    });
  }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.productsApi
      .getProducts({
        search: this.search,
        category: this.category,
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
          this.error.set('Unable to load products. Please try again.');
          this.loading.set(false);
        }
      });
  }
}
