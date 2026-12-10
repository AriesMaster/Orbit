import { Routes } from '@angular/router';

const pages = [
  ['tasks', 'My tasks', 'Manage your assigned work and deadlines.'],
  ['analytics', 'Analytics', 'Understand trends and team performance.'],
  ['search', 'Search', 'Find projects and tasks across the workspace.'],
  ['ai', 'AI Copilot', 'Get useful insights and plan next steps.'],
  ['settings', 'Settings', 'Manage workspace preferences.'],
] as const;

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'overview' },
  { path: 'overview', title: 'Overview | Orbit', loadComponent: () => import('./features/overview/overview').then(m => m.Overview) },
  { path: 'projects', title: 'Projects | Orbit', loadComponent: () => import('./features/projects/projects').then(m => m.Projects) },
  ...pages.map(([path, heading, description]) => ({
    path,
    title: heading + ' | Orbit',
    data: { heading, description },
    loadComponent: () => import('./features/workspace/workspace-page').then(m => m.WorkspacePage),
  })),
  { path: '**', redirectTo: 'overview' },
];
