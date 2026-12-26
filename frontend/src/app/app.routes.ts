import { Routes } from '@angular/router';
import { adminGuard } from './core/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home)
  },
  {
    path: 'shop',
    loadComponent: () => import('./pages/shop/shop').then((m) => m.Shop)
  },
  {
    path: 'category/:slug',
    loadComponent: () => import('./pages/category/category').then((m) => m.CategoryPage)
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./pages/product-detail/product-detail').then((m) => m.ProductDetail)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.About)
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact)
  },
  {
    path: 'admin/login',
    loadComponent: () => import('./pages/admin-login/admin-login').then((m) => m.AdminLogin)
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./pages/admin-dashboard/admin-dashboard').then((m) => m.AdminDashboard)
  },
  { path: '**', redirectTo: '' }
];
