import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideSparkles, LucideArrowRight } from '@lucide/angular';
import { DEMO_DATE } from '../../core/workspace/demo-data';
import { WorkspaceStore } from '../../core/workspace/workspace-store';
import { buildInsights, InsightKind } from './insights';

type Focus = 'all' | 'risks' | 'priorities' | 'progress';

@Component({
  selector: 'orbit-copilot',
  imports: [RouterLink, LucideSparkles, LucideArrowRight],
  templateUrl: './copilot.html',
  styleUrl: './copilot.scss',
})
export class Copilot {
  protected readonly store = inject(WorkspaceStore);
  protected readonly focus = signal<Focus>('all');
  protected readonly accessToken = signal('');
  protected readonly aiLoading = signal(false);
  protected readonly aiResult = signal('');
  protected readonly aiError = signal('');
  protected async generateBriefing(): Promise<void> {
    if (this.aiLoading() || !this.accessToken().trim()) return;
    const accessToken = this.accessToken().trim();
    this.accessToken.set('');
    this.aiResult.set('');
    this.aiError.set('');
    this.aiLoading.set(true);
    const tasks = this.store.tasks();
    const open = tasks.filter(task => task.status !== 'Done');
    const metrics = { total: tasks.length, open: open.length, completed: tasks.length - open.length,
      blocked: open.filter(task => task.status === 'Blocked').length,
      overdue: open.filter(task => task.dueDate < DEMO_DATE).length,
      dueToday: open.filter(task => task.dueDate === DEMO_DATE).length,
      highPriority: open.filter(task => task.priority === 'High' || task.priority === 'Urgent').length };
    try {
      const response = await fetch('/.netlify/functions/copilot', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + accessToken },
        body: JSON.stringify({ focus: this.focus(), metrics }), signal: AbortSignal.timeout(25000),
      });
      if (!response.ok) {
        this.aiError.set(response.status === 401 ? 'Invalid demo access token.' : response.status === 429 ? 'Request limit reached. Try again later.' : 'Generative AI unavailable. Local insights remain available.');
        return;
      }
      const data: unknown = await response.json();
      if (data && typeof data === 'object' && 'text' in data && typeof data.text === 'string') this.aiResult.set(data.text);
      else this.aiError.set('Unexpected AI response.');
    } catch { this.aiError.set('Unable to connect to AI service. Local insights remain available.'); }
    finally { this.aiLoading.set(false); }
  }

  protected readonly options: readonly { label: string; value: Focus }[] = [
    { label: 'All insights', value: 'all' }, { label: 'Delivery risks', value: 'risks' },
    { label: 'Priorities', value: 'priorities' }, { label: 'Completed projects', value: 'progress' },
  ];
  protected readonly insights = computed(() => buildInsights(this.store.projects, this.store.tasks(), DEMO_DATE));
  protected readonly visible = computed(() => this.insights().filter(item => {
    const focus = this.focus();
    return focus === 'all' || (focus === 'risks' && ['blocked', 'overdue', 'due-today'].includes(item.kind)) ||
      (focus === 'priorities' && item.kind === 'priority') || (focus === 'progress' && item.kind === 'progress');
  }));
  protected readonly nextSteps = computed(() => {
    const ids = [...new Set(this.insights().flatMap(item => item.taskIds))];
    return ids.map(id => this.store.tasks().find(task => task.id === id)).filter(task => task !== undefined);
  });
  protected taskTitle(id: string): string { return this.store.tasks().find(task => task.id === id)?.title ?? id; }
  protected label(kind: InsightKind): string {
    return ({ blocked: 'Blocked', overdue: 'Overdue', 'due-today': 'Due today', priority: 'Priority', progress: 'Progress' })[kind];
  }
}
