import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme';

describe('ThemeService', () => {
  beforeEach(() => localStorage.removeItem('orbit.theme'));
  afterEach(() => {
    localStorage.removeItem('orbit.theme');
    document.documentElement.removeAttribute('data-theme');
  });

  it('defaults to system and persists the selected theme', () => {
    const service = TestBed.inject(ThemeService);
    expect(service.theme()).toBe('system');
    service.setTheme('dark');
    TestBed.tick();
    expect(service.theme()).toBe('dark');
    expect(TestBed.inject(DOCUMENT).documentElement.dataset['theme']).toBe('dark');
    expect(localStorage.getItem('orbit.theme')).toBe('dark');
  });
});
