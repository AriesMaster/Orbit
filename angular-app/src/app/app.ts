import { Component, inject, signal } from '@angular/core';
import { LucideDynamicIcon, LucideLayoutDashboard, LucideFolderKanban, LucideListChecks, LucideChartNoAxesCombined, LucideSearch, LucideSparkles, LucideSettings, LucideMenu } from '@lucide/angular';
import { DOCUMENT } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeService, Theme } from './core/theme/theme';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet, LucideDynamicIcon, LucideMenu, LucideSearch],
  selector: 'app-root',
  host: { '(document:keydown)': 'handleShortcut($event)' },
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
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

  protected handleShortcut(event: KeyboardEvent): void {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k' || event.defaultPrevented || event.repeat) return;
    const active = this.document.activeElement;
    if (active?.closest('[role="dialog"], .ant-drawer, form')) return;
    event.preventDefault();
    this.menuOpen.set(false);
    if (this.router.isActive('/search', { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' })) {
      this.document.getElementById('workspace-search-input')?.focus();
    } else {
      void this.router.navigate(['/search']);
    }
  }

  protected toggleMenu(): void { this.menuOpen.update(open => !open); }

  protected changeTheme(value: string): void {
    if (value === 'system' || value === 'light' || value === 'dark') this.appearance.setTheme(value);
  }
}
