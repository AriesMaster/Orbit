import { Component, input } from '@angular/core';

@Component({
  selector: 'orbit-metric-card',
  template: `
    <div class="metric">
      <span class="label">{{ label() }}</span>
      <strong [class.attention]="attention() && value() > 0">{{ value() }}</strong>
      <span class="detail">{{ detail() }}</span>
    </div>
  `,
  styles: `
    :host { display: block; min-width: 0; }
    .metric { display: grid; gap: .5rem; height: 100%; padding: 1.25rem; border: 1px solid var(--orbit-border); border-radius: var(--orbit-radius-12); background: var(--orbit-surface); }
    .label, .detail { color: var(--orbit-text-muted); font-size: .875rem; }
    strong { font-size: 2rem; font-weight: 650; letter-spacing: -.045em; line-height: 1.2; font-variant-numeric: tabular-nums; }
    .attention { color: var(--orbit-danger); }
    .detail { font-size: .75rem; }
  `,
})
export class MetricCard {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly detail = input('');
  readonly attention = input(false);
}
