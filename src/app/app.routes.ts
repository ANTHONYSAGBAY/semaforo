import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./inicio/inicio.page').then(m => m.InicioPage) },
  { path: 'roja', loadComponent: () => import('./pages/roja/roja.page').then(m => m.RojaPage) },
  { path: 'amarilla', loadComponent: () => import('./pages/amarilla/amarilla.page').then(m => m.AmarillaPage) },
  { path: 'verde', loadComponent: () => import('./pages/verde/verde.page').then(m => m.VerdePage) },
];
