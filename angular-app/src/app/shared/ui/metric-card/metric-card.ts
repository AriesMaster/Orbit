import { Component, input } from '@angular/core';

@Component({
  selector: 'orbit-metric-card',
  template: `
    <div class="metric">
      <div class="metric-heading"><span class="label">{{ label() }}</span><span class="metric-mark" [class.alert-mark]="attention() && value() > 0" aria-hidden="true"></span></div>
      <strong [class.attention]="attention() && value() > 0">{{ value() }}</strong>
      <span class="detail">{{ detail() }}</span>
    </div>
  `,
  styles: `
    :host { display: block; min-width: 0; }
    .metric { display: grid; gap: .5rem; height: 100%; padding: 1.25rem; border: 1px solid var(--orbit-border); border-radius: var(--orbit-radius-12); background: var(--orbit-surface); }
    .metric-heading { display:flex; align-items:center; justify-content:space-between; gap:.5rem; }
    .metric-mark { width:8px; height:8px; border-radius:50%; background:var(--orbit-primary); flex-shrink:0; }
    .alert-mark { background:var(--orbit-danger); }
    .label, .detail { color: var(--orbit-text-muted); font-size: .875rem; }
    strong { font-size: 2rem; font-weight: 700; letter-spacing: -.045em; line-height: 1.2; font-variant-numeric: tabular-nums; }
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
