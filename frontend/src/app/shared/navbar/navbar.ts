import { Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  private readonly router = inject(Router);
  readonly menuOpen = signal(false);
  readonly searchOpen = signal(false);
  readonly scrolled = signal(false);
  query = '';

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 12);
  }

  toggleMenu() {
    this.menuOpen.update((value) => !value);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  toggleSearch() {
    this.searchOpen.update((value) => !value);
  }

  submitSearch() {
    const search = this.query.trim();
    this.router.navigate(['/shop'], { queryParams: search ? { search } : {} });
    this.searchOpen.set(false);
    this.menuOpen.set(false);
  }
}
