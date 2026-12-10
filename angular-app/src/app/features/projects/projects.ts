import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { LucideSearch, LucideLayoutGrid, LucideList } from '@lucide/angular';
import { summarize } from '../../core/workspace/demo-data';

import { WorkspaceStore } from '../../core/workspace/workspace-store';

export type ProjectFilter = 'all' | 'attention' | 'on-track' | 'complete';
type ProjectRow = ReturnType<typeof summarize>['progress'][number] & { status: 'Needs attention' | 'On track' | 'Complete' };

export function filterProjects(rows: readonly ProjectRow[], query: string, filter: ProjectFilter): ProjectRow[] {
  const term = query.trim().toLowerCase();
  return rows.filter(row => (!term || (row.name + ' ' + row.owner).toLowerCase().includes(term)) &&
    (filter === 'all' || (filter === 'attention' && row.status === 'Needs attention') ||
      (filter === 'on-track' && row.status === 'On track') || (filter === 'complete' && row.status === 'Complete')));
}

@Component({
  selector: 'orbit-projects',
  imports: [RouterLink, NzTableModule, NzButtonModule, LucideSearch, LucideLayoutGrid, LucideList],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private readonly store = inject(WorkspaceStore);
  protected readonly query = signal('');
  protected readonly filter = signal<ProjectFilter>('all');
  protected readonly view = signal<'table' | 'cards'>('table');
  protected readonly selected = signal<string | null>(inject(ActivatedRoute).snapshot.queryParamMap.get('project'));
  protected readonly rows = computed<ProjectRow[]>(() => {
    const summary = this.store.summary();
    return summary.progress.map(row => ({ ...row,
      status: row.total > 0 && row.done === row.total ? 'Complete' :
        summary.attention.some(task => task.projectId === row.id) ? 'Needs attention' : 'On track',
    }));
  });
  protected readonly counts = computed(() => ({ total: this.rows().length, atRisk: this.rows().filter(row => row.status === 'Needs attention').length, complete: this.rows().filter(row => row.status === 'Complete').length }));
  protected readonly filtered = computed(() => filterProjects(this.rows(), this.query(), this.filter()));
  protected readonly selectedProject = computed(() => this.filtered().find(row => row.id === this.selected()));
  protected readonly selectedTasks = computed(() => this.store.tasks().filter(task => task.projectId === this.selectedProject()?.id));

  protected setFilter(value: string): void {
    if (value === 'all' || value === 'attention' || value === 'on-track' || value === 'complete') this.filter.set(value);
  }

  protected toggleProject(id: string): void { this.selected.update(value => value === id ? null : id); }
  protected clear(): void { this.query.set(''); this.filter.set('all'); }
}
