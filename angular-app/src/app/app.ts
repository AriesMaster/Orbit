import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeService, Theme } from './core/theme/theme';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly appearance = inject(ThemeService);
  protected readonly menuOpen = signal(false);
  protected readonly navigation = [
    { label: 'Overview', path: '/overview' },
    { label: 'Projects', path: '/projects' },
    { label: 'My tasks', path: '/tasks' },
    { label: 'Analytics', path: '/analytics' },
    { label: 'Search', path: '/search' },
    { label: 'AI Copilot', path: '/ai' },
    { label: 'Settings', path: '/settings' },
  ] as const;
  protected readonly themes: readonly Theme[] = ['system', 'light', 'dark'];

  protected toggleMenu(): void { this.menuOpen.update(open => !open); }

  protected changeTheme(value: string): void {
    if (value === 'system' || value === 'light' || value === 'dark') this.appearance.setTheme(value);
  }
}
