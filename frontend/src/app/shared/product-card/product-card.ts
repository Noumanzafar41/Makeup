import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CATEGORY_LABELS, Product } from '../../core/models';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  @Input({ required: true }) product!: Product;

  categoryLabel(slug: string) {
    return CATEGORY_LABELS[slug] || slug;
  }

  onImageError(event: Event) {
    const image = event.target as HTMLImageElement;
    image.src =
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80';
  }
}
