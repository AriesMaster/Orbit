import { Component, inject, signal } from '@angular/core';
import { LucideDynamicIcon, LucideLayoutDashboard, LucideFolderKanban, LucideListChecks, LucideChartNoAxesCombined, LucideSearch, LucideSparkles, LucideSettings, LucideMenu } from '@lucide/angular';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeService, Theme } from './core/theme/theme';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet, LucideDynamicIcon, LucideMenu],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly appearance = inject(ThemeService);
  protected readonly menuOpen = signal(false);
  protected readonly navigation = [
    { label: 'Overview', path: '/overview', icon: LucideLayoutDashboard },
    { label: 'Projects', path: '/projects', icon: LucideFolderKanban },
    { label: 'My tasks', path: '/tasks', icon: LucideListChecks },
    { label: 'Analytics', path: '/analytics', icon: LucideChartNoAxesCombined },
    { label: 'Search', path: '/search', icon: LucideSearch },
    { label: 'AI Copilot', path: '/ai', icon: LucideSparkles },
    { label: 'Settings', path: '/settings', icon: LucideSettings },
  ] as const;
  protected readonly themes: readonly Theme[] = ['system', 'light', 'dark'];

  protected toggleMenu(): void { this.menuOpen.update(open => !open); }

  protected changeTheme(value: string): void {
    if (value === 'system' || value === 'light' || value === 'dark') this.appearance.setTheme(value);
  }
}
