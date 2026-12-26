import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../core/product.service';
import { AuthService } from '../../core/auth.service';
import { CATEGORY_LABELS, Product } from '../../core/models';
import { Loader } from '../../shared/loader/loader';

@Component({
  selector: 'app-admin-dashboard',
  imports: [ReactiveFormsModule, CurrencyPipe, Loader],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {
  private readonly productsApi = inject(ProductService);
  private readonly fb = inject(FormBuilder);
  readonly auth = inject(AuthService);

  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal('');
  readonly success = signal('');
  readonly products = signal<Product[]>([]);
  readonly editingId = signal<string | null>(null);
  readonly categories = Object.entries(CATEGORY_LABELS);

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    brand: ['', Validators.required],
    category: ['liquid-foundations', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    description: ['', Validators.required],
    shortDescription: [''],
    highlightsText: [''],
    image: ['', Validators.required],
    affiliateUrl: ['', Validators.required],
    featured: [false],
    trending: [false],
    bestseller: [false]
  });

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.productsApi.getProducts({ sort: 'newest' }).subscribe({
      next: (res) => {
        this.products.set(res.products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Unable to load products.');
        this.loading.set(false);
      }
    });
  }

  edit(product: Product) {
    this.editingId.set(product.id);
    this.success.set('');
    this.error.set('');
    this.form.setValue({
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      description: product.description,
      shortDescription: product.shortDescription || '',
      highlightsText: (product.highlights || []).join('\n'),
      image: product.image,
      affiliateUrl: product.affiliateUrl,
      featured: product.featured,
      trending: !!product.trending,
      bestseller: !!product.bestseller
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetForm() {
    this.editingId.set(null);
    this.form.reset({
      name: '',
      brand: '',
      category: 'liquid-foundations',
      price: 0,
      description: '',
      shortDescription: '',
      highlightsText: '',
      image: '',
      affiliateUrl: '',
      featured: false,
      trending: false,
      bestseller: false
    });
  }

  save() {
    this.error.set('');
    this.success.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set('Please complete all required product fields.');
      return;
    }

    const value = this.form.getRawValue();
    const payload = {
      name: value.name,
      brand: value.brand,
      category: value.category,
      price: Number(value.price),
      description: value.description,
      shortDescription: value.shortDescription,
      highlights: value.highlightsText
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean),
      image: value.image,
      affiliateUrl: value.affiliateUrl,
      featured: value.featured,
      trending: value.trending,
      bestseller: value.bestseller
    };

    this.saving.set(true);
    const request = this.editingId()
      ? this.productsApi.updateProduct(this.editingId() as string, payload)
      : this.productsApi.createProduct(payload);

    request.subscribe({
      next: (res) => {
        this.success.set(res.message || 'Product saved.');
        this.saving.set(false);
        this.resetForm();
        this.load();
      },
      error: (err) => {
        this.saving.set(false);
        this.error.set(err.error?.message || 'Unable to save product.');
      }
    });
  }

  remove(product: Product) {
    if (!confirm(`Delete ${product.name}?`)) return;
    this.productsApi.deleteProduct(product.id).subscribe({
      next: () => {
        this.success.set('Product deleted.');
        this.load();
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Unable to delete product.');
      }
    });
  }

  categoryLabel(slug: string) {
    return CATEGORY_LABELS[slug] || slug;
  }
}
