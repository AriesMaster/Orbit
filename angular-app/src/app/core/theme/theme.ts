import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';

export type Theme = 'system' | 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly key = 'orbit.theme';
  private readonly preference = signal<Theme>(this.read());
  readonly theme = this.preference.asReadonly();

  constructor() {
    effect(() => {
      const value = this.theme();
      this.document.documentElement.dataset['theme'] = value;
      try { this.document.defaultView?.localStorage.setItem(this.key, value); } catch { /* Storage can be unavailable. */ }
    });
  }

  setTheme(value: Theme): void { this.preference.set(value); }

  private read(): Theme {
    try {
      const value = this.document.defaultView?.localStorage.getItem(this.key);
      if (value === 'light' || value === 'dark') return value;
    } catch { /* Fall back to system. */ }
    return 'system';
  }
}
