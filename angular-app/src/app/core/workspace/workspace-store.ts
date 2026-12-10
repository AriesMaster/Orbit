import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import { DEMO_DATE, PROJECTS, TASKS, summarize, Task, TaskStatus } from './demo-data';

export const STATUSES: readonly TaskStatus[] = ['To do', 'In progress', 'Blocked', 'Done'];
const STORAGE_KEY = 'orbit.task-statuses.v1';

export function restoreTasks(raw: string | null): readonly Task[] {
  if (!raw) return TASKS;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return TASKS;
    const record = parsed as Record<string, unknown>;
    return TASKS.map(task => {
      const status = STATUSES.find(value => value === record[task.id]);
      return status ? { ...task, status } : task;
    });
  } catch { return TASKS; }
}

@Injectable({ providedIn: 'root' })
export class WorkspaceStore {
  private readonly document = inject(DOCUMENT);
  private readonly state = signal<readonly Task[]>(this.read());
  readonly tasks = this.state.asReadonly();
  readonly projects = PROJECTS;
  readonly summary = computed(() => summarize(this.projects, this.tasks(), DEMO_DATE));
  private readonly storageWarning = signal(false);
  readonly persistenceUnavailable = this.storageWarning.asReadonly();

  move(id: string, status: TaskStatus): boolean {
    const task = this.tasks().find(item => item.id === id);
    if (!task || task.status === status || !STATUSES.includes(status)) return false;
    this.state.update(items => items.map(item => item.id === id ? { ...item, status } : item));
    this.persist();
    return true;
  }

  private read(): readonly Task[] {
    try { return restoreTasks(this.document.defaultView?.localStorage.getItem(STORAGE_KEY) ?? null); }
    catch { return TASKS; }
  }

  private persist(): void {
    try {
      const storage = this.document.defaultView?.localStorage;
      if (!storage) { this.storageWarning.set(true); return; }
      storage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(this.tasks().map(task => [task.id, task.status]))));
      this.storageWarning.set(false);
    } catch { this.storageWarning.set(true); }
  }
}
