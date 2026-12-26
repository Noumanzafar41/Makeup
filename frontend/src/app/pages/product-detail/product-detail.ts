import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../../core/product.service';
import { CATEGORY_LABELS, Product } from '../../core/models';
import { Loader } from '../../shared/loader/loader';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, RouterLink, Loader],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly productsApi = inject(ProductService);

  readonly loading = signal(true);
  readonly error = signal('');
  readonly product = signal<Product | null>(null);

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (!id) {
        this.error.set('Product not found.');
        this.loading.set(false);
        return;
      }
      this.load(id);
    });
  }

  categoryLabel(slug: string) {
    return CATEGORY_LABELS[slug] || slug;
  }

  private load(id: string) {
    this.loading.set(true);
    this.error.set('');
    this.productsApi.getProduct(id).subscribe({
      next: (res) => {
        this.product.set(res.product);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('This product could not be found.');
        this.loading.set(false);
      }
    });
  }
}
