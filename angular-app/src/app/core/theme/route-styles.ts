import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';

const pending = new Map<string, Promise<void>>();

export function loadUiStyles(name: 'table' | 'drawer'): Promise<void> {
  const doc = inject(DOCUMENT);
  const existing = pending.get(name);
  if (existing) return existing;
  const promise = new Promise<void>((resolve, reject) => {
    const link = doc.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('ui-styles/' + name + '/index.min.css', doc.baseURI).href;
    link.onload = () => resolve();
    link.onerror = () => { link.remove(); pending.delete(name); reject(new Error('Unable to load ' + name + ' styles')); };
    // Keep Orbit's theme adapter after library rules in cascade order.
    const global = doc.head.querySelector('link[rel="stylesheet"][href*="styles"]');
    doc.head.insertBefore(link, global);
  });
  pending.set(name, promise);
  return promise;
}
