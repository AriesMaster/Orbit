import { Component, computed, inject, signal } from '@angular/core';
import { CdkDrag, CdkDragDrop, CdkDragHandle, CdkDropList, CdkDropListGroup } from '@angular/cdk/drag-drop';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { Task, TaskStatus } from '../../core/workspace/demo-data';
import { STATUSES, WorkspaceStore } from '../../core/workspace/workspace-store';

@Component({
  selector: 'orbit-board',
  imports: [CdkDrag, CdkDragHandle, CdkDropList, CdkDropListGroup, NzButtonModule],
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
  protected readonly visible = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.store.tasks().filter(task => (this.project() === 'all' || task.projectId === this.project()) &&
      (!query || (task.title + ' ' + task.id).toLowerCase().includes(query)));
  });
  protected readonly columns = computed(() => STATUSES.map(status => ({ status, tasks: this.visible().filter(task => task.status === status) })));

  protected projectName(id: string): string { return this.store.projects.find(project => project.id === id)?.name ?? id; }

  protected changeStatus(task: Task, value: string): void {
    const status = STATUSES.find(item => item === value);
    if (status && this.store.move(task.id, status)) this.announcement.set(task.title + ' moved to ' + status + '.');
  }

  protected drop(event: CdkDragDrop<TaskStatus, TaskStatus, Task>): void {
    this.changeStatus(event.item.data, event.container.data);
  }
}
