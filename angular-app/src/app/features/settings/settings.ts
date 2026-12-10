import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { Theme, ThemeService } from '../../core/theme/theme';
import { WorkspaceStore } from '../../core/workspace/workspace-store';

@Component({
  selector: 'orbit-settings',
  imports: [NzButtonModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings {
  protected readonly appearance = inject(ThemeService);
  protected readonly store = inject(WorkspaceStore);
  private readonly document = inject(DOCUMENT);
  protected readonly themes: readonly Theme[] = ['system', 'light', 'dark'];
  protected readonly confirming = signal(false);
  protected readonly message = signal('');

  protected reset(): void {
    if (!this.confirming()) return;
    this.store.resetDemo();
    this.confirming.set(false);
    this.message.set(this.store.persistenceUnavailable() ? 'Demo restored for this session only; browser storage is unavailable.' : 'Original demo tasks restored.');
  }

  protected exportWorkspace(): void {
    const win = this.document.defaultView;
    if (!win) return;
    let url: string | undefined;
    try {
      const blob = new Blob([this.store.exportJson()], { type: 'application/json' });
      url = URL.createObjectURL(blob);
      const link = this.document.createElement('a');
      link.href = url;
      link.download = 'orbit-workspace.json';
      this.document.body.appendChild(link);
      try { link.click(); } finally { link.remove(); }
      this.message.set('Workspace export requested.');
      const cleanupUrl = url;
      win.setTimeout(() => URL.revokeObjectURL(cleanupUrl), 1000);
    } catch {
      if (url) URL.revokeObjectURL(url);
      this.message.set('Unable to export the workspace in this browser.');
    }
  }
}
