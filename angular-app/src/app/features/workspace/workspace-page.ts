import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-workspace-page',
  template: `
    <div class="page-heading"><p class="eyebrow">Workspace</p><h1>{{ title }}</h1><p>{{ description }}</p></div>
    <section class="panel" aria-labelledby="status-heading">
      <p class="eyebrow">Development preview</p>
      <h2 id="status-heading">{{ title === 'Overview' ? 'Your workspace starts here' : title + ' is coming next' }}</h2>
      <p>Navigation and theme preferences are ready. Workspace functionality and synthetic data will be added in subsequent releases.</p>
    </section>
  `,
  styles: `
    :host { display: block; max-width: 80rem; margin-inline: auto; }
    .page-heading { margin-bottom: 2rem; }
    h1 { font-size: clamp(1.75rem, 4vw, 2.25rem); margin: .25rem 0 .5rem; letter-spacing: -.035em; }
    h2 { font-size: 1.125rem; margin: .5rem 0; }
    p { color: var(--orbit-text-muted); margin: 0; max-width: 65ch; }
    .eyebrow { font-size: .75rem; letter-spacing: .07em; text-transform: uppercase; font-weight: 600; }
    .panel { padding: 1.5rem; border: 1px solid var(--orbit-border); border-radius: var(--orbit-radius-12); background: var(--orbit-surface); }
  `,
})
export class WorkspacePage {
  private readonly route = inject(ActivatedRoute);
  protected readonly title = this.route.snapshot.data['heading'] as string;
  protected readonly description = this.route.snapshot.data['description'] as string;
}
