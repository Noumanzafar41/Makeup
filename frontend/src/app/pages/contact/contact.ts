import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContentService } from '../../core/content.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  private readonly fb = inject(FormBuilder);
  private readonly content = inject(ContentService);

  readonly sending = signal(false);
  readonly success = signal('');
  readonly error = signal('');

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.maxLength(140)]],
    message: ['', [Validators.required, Validators.maxLength(2000)]]
  });

  submit() {
    this.success.set('');
    this.error.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set('Please complete every field with valid details.');
      return;
    }

    this.sending.set(true);
    this.content.sendContact(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.success.set(res.message);
        this.form.reset();
        this.sending.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Unable to send your message right now.');
        this.sending.set(false);
      }
    });
  }
}
