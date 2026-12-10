import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CdkDrag, CdkDragDrop, CdkDragHandle, CdkDropList, CdkDropListGroup } from '@angular/cdk/drag-drop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { DEMO_DATE, Task, TaskStatus, TaskPriority } from '../../core/workspace/demo-data';
import { PRIORITIES, STATUSES, TaskDraft, validateDraft, WorkspaceStore } from '../../core/workspace/workspace-store';

@Component({
  selector: 'orbit-board',
  imports: [CdkDrag, CdkDragHandle, CdkDropList, CdkDropListGroup, NzButtonModule, NzDrawerModule, ReactiveFormsModule],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  protected readonly store = inject(WorkspaceStore);
  protected readonly project = signal('all');
  protected readonly query = signal('');
  protected readonly mode = signal<'board' | 'list'>('board');
  protected readonly announcement = signal('');
  protected readonly statuses = STATUSES;
  protected readonly demoDate = DEMO_DATE;
  protected readonly priorities = PRIORITIES;
  protected readonly priority = signal('all');
  protected readonly editorOpen = signal(false);
  protected readonly editingId = signal<string | null>(null);
  protected readonly error = signal('');
  protected readonly confirmDelete = signal(false);
  protected readonly editor = new FormGroup({
    title: new FormControl('', { nonNullable: true }),
    projectId: new FormControl('web', { nonNullable: true }),
    status: new FormControl<TaskStatus>('To do', { nonNullable: true }),
    dueDate: new FormControl(DEMO_DATE, { nonNullable: true }),
    priority: new FormControl<TaskPriority>('Medium', { nonNullable: true }),
    description: new FormControl('', { nonNullable: true }),
  });
  protected readonly visible = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.store.tasks().filter(task => (this.project() === 'all' || task.projectId === this.project()) &&
      (this.priority() === 'all' || (task.priority ?? 'Medium') === this.priority()) &&
      (!query || (task.title + ' ' + task.id).toLowerCase().includes(query)));
  });
  protected readonly columns = computed(() => STATUSES.map(status => ({ status, tasks: this.visible().filter(task => task.status === status) })));

  constructor() {
    const id = inject(ActivatedRoute).snapshot.queryParamMap.get('task');
    const task = this.store.tasks().find(item => item.id === id);
    if (task) {
      this.project.set(task.projectId);
      this.openEditor(task);
    } else if (id) {
      this.announcement.set('Task not found in this workspace.');
    }
  }

  protected projectName(id: string): string { return this.store.projects.find(project => project.id === id)?.name ?? id; }

  protected changeStatus(task: Task, value: string): void {
    const status = STATUSES.find(item => item === value);
    if (status && this.store.move(task.id, status)) this.announcement.set(task.title + ' moved to ' + status + '.');
  }

  protected openEditor(task?: Task): void {
    this.editingId.set(task?.id ?? null);
    this.error.set('');
    this.confirmDelete.set(false);
    const fallback = this.project() === 'all' ? this.store.projects[0].id : this.project();
    this.editor.reset({
      title: task?.title ?? '', projectId: task?.projectId ?? fallback,
      status: task?.status ?? 'To do', dueDate: task?.dueDate ?? DEMO_DATE,
      priority: task?.priority ?? 'Medium', description: task?.description ?? '',
    });
    this.editorOpen.set(true);
  }

  protected closeEditor(): void {
    this.editorOpen.set(false);
    this.confirmDelete.set(false);
    this.error.set('');
  }

  protected saveTask(): void {
    const draft: TaskDraft = this.editor.getRawValue();
    const error = validateDraft(draft);
    if (error) { this.error.set(error); return; }
    const id = this.editingId();
    const saved = id ? this.store.edit(id, draft) : this.store.create(draft);
    if (!saved) { this.error.set('Task could not be saved.'); return; }
    this.announcement.set(draft.title.trim() + (id ? ' updated.' : ' created.'));
    this.closeEditor();
  }

  protected deleteTask(): void {
    const id = this.editingId();
    if (!id || !this.confirmDelete()) return;
    if (!this.store.remove(id)) { this.error.set('Task no longer exists.'); return; }
    this.announcement.set('Task deleted.');
    this.closeEditor();
  }

  protected drop(event: CdkDragDrop<TaskStatus, TaskStatus, Task>): void {
    this.changeStatus(event.item.data, event.container.data);
  }
}
