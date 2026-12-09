import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Orbit — Workspace',
    loadComponent: () => import('./features/overview/overview').then((m) => m.Overview),
  },
  { path: '**', redirectTo: '' },
];
