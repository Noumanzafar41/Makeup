import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ContentService } from '../../core/content.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, FormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  private readonly content = inject(ContentService);
  email = '';
  status = signal('');
  error = signal('');
  sending = signal(false);
  year = new Date().getFullYear();

  subscribe() {
    this.status.set('');
    this.error.set('');
    this.sending.set(true);
    this.content.subscribe(this.email).subscribe({
      next: (res) => {
        this.status.set(res.message);
        this.email = '';
        this.sending.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Unable to subscribe right now.');
        this.sending.set(false);
      }
    });
  }
}
