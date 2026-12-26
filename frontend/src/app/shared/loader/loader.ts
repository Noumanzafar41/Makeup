import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loader',
  template: `
    <div class="loader" role="status" aria-live="polite">
      <span class="orb"></span>
      <p>{{ message() }}</p>
    </div>
  `,
  styles: `
    .loader {
      display: grid;
      justify-items: center;
      gap: 0.9rem;
      padding: 3.5rem 1rem;
      color: var(--brown-soft);
    }
    .orb {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 2px solid var(--blush);
      border-top-color: var(--gold);
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `
})
export class Loader {
  message = input('Curating your beauty edit...');
}
