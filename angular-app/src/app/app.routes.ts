import { Routes } from '@angular/router';

const pages = [
  ['ai', 'AI Copilot', 'Get useful insights and plan next steps.'],
] as const;

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'overview' },
  { path: 'overview', title: 'Overview | Orbit', loadComponent: () => import('./features/overview/overview').then(m => m.Overview) },
  { path: 'projects', title: 'Projects | Orbit', loadComponent: () => import('./features/projects/projects').then(m => m.Projects) },
  { path: 'tasks', title: 'Task board | Orbit', loadComponent: () => import('./features/board/board').then(m => m.Board) },
  { path: 'analytics', title: 'Analytics | Orbit', loadComponent: () => import('./features/analytics/analytics').then(m => m.Analytics) },
  { path: 'search', title: 'Search | Orbit', loadComponent: () => import('./features/search/search').then(m => m.Search) },
  { path: 'settings', title: 'Settings | Orbit', loadComponent: () => import('./features/settings/settings').then(m => m.Settings) },
  ...pages.map(([path, heading, description]) => ({
    path,
    title: heading + ' | Orbit',
    data: { heading, description },
    loadComponent: () => import('./features/workspace/workspace-page').then(m => m.WorkspacePage),
  })),
  { path: '**', redirectTo: 'overview' },
];
