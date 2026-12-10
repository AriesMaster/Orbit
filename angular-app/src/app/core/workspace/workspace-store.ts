import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import { DEMO_DATE, PROJECTS, TASKS, summarize, Task, TaskStatus, TaskPriority } from './demo-data';

export const STATUSES: readonly TaskStatus[] = ['To do', 'In progress', 'Blocked', 'Done'];
export const PRIORITIES: readonly TaskPriority[] = ['Low', 'Medium', 'High', 'Urgent'];
const STORAGE_KEY = 'orbit.tasks.v2';
const LEGACY_KEY = 'orbit.task-statuses.v1';

export type TaskDraft = Omit<Task, 'id'>;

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

function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateDraft(value: TaskDraft): string | null {
  if (!value.title.trim() || value.title.trim().length > 120) return 'Enter a title between 1 and 120 characters.';
  if (!PROJECTS.some(project => project.id === value.projectId)) return 'Select a valid project.';
  if (!STATUSES.includes(value.status)) return 'Select a valid status.';
  if (!PRIORITIES.includes(value.priority ?? 'Medium')) return 'Select a valid priority.';
  if (!validDate(value.dueDate)) return 'Enter a valid due date.';
  if ((value.description ?? '').length > 2000) return 'Description must be at most 2,000 characters.';
  return null;
}

function normalize(value: TaskDraft): TaskDraft {
  return { title: value.title.trim(), projectId: value.projectId, status: value.status,
    dueDate: value.dueDate, priority: value.priority ?? 'Medium', description: (value.description ?? '').trim() };
}

export function restoreWorkspace(raw: string | null, legacy: string | null = null): readonly Task[] {
  if (raw === null) return restoreTasks(legacy);
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return restoreTasks(legacy);
    const ids = new Set<string>();
    const result: Task[] = [];
    for (const item of parsed as unknown[]) {
      if (!item || typeof item !== 'object') return restoreTasks(legacy);
      const record = item as Record<string, unknown>;
      if (typeof record['id'] !== 'string' || !record['id'] || ids.has(record['id']) ||
          typeof record['title'] !== 'string' || typeof record['projectId'] !== 'string' ||
          typeof record['dueDate'] !== 'string' || typeof record['status'] !== 'string' ||
          (record['description'] !== undefined && typeof record['description'] !== 'string') ||
          (record['priority'] !== undefined && typeof record['priority'] !== 'string')) return restoreTasks(legacy);
      const task = record as unknown as Task;
      if (validateDraft(task)) return restoreTasks(legacy);
      ids.add(task.id);
      result.push({ id: task.id, ...normalize(task) });
    }
    return result;
  } catch { return restoreTasks(legacy); }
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

  create(draft: TaskDraft): Task | null {
    if (validateDraft(draft)) return null;
    const task: Task = { id: 'T-' + crypto.randomUUID(), ...normalize(draft) };
    this.state.update(items => [...items, task]);
    this.persist();
    return task;
  }

  edit(id: string, draft: TaskDraft): boolean {
    if (validateDraft(draft) || !this.tasks().some(task => task.id === id)) return false;
    this.state.update(items => items.map(task => task.id === id ? { id, ...normalize(draft) } : task));
    this.persist();
    return true;
  }

  remove(id: string): boolean {
    if (!this.tasks().some(task => task.id === id)) return false;
    this.state.update(items => items.filter(task => task.id !== id));
    this.persist();
    return true;
  }

  move(id: string, status: TaskStatus): boolean {
    const task = this.tasks().find(item => item.id === id);
    if (!task || task.status === status || !STATUSES.includes(status)) return false;
    return this.edit(id, { ...task, status });
  }

  resetDemo(): void {
    this.state.set(TASKS.map(task => ({ ...task })));
    this.persist();
  }

  exportJson(): string {
    return JSON.stringify({ schemaVersion: 1, demoDate: DEMO_DATE, projects: this.projects, tasks: this.tasks() }, null, 2);
  }

  private read(): readonly Task[] {
    try {
      const storage = this.document.defaultView?.localStorage;
      return restoreWorkspace(storage?.getItem(STORAGE_KEY) ?? null, storage?.getItem(LEGACY_KEY) ?? null);
    } catch { return TASKS; }
  }

  private persist(): void {
    try {
      const storage = this.document.defaultView?.localStorage;
      if (!storage) { this.storageWarning.set(true); return; }
      storage.setItem(STORAGE_KEY, JSON.stringify(this.tasks()));
      this.storageWarning.set(false);
    } catch { this.storageWarning.set(true); }
  }
}
