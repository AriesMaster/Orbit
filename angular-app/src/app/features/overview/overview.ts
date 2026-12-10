import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { ACTIVITY, DEMO_DATE, PROJECTS, TASKS, summarize, Task } from '../../core/workspace/demo-data';
import { MetricCard } from '../../shared/ui/metric-card/metric-card';

@Component({
  selector: 'orbit-overview',
  imports: [MetricCard, RouterLink, NzButtonModule],
  templateUrl: './overview.html',
  styleUrl: './overview.scss',
})
export class Overview {
  protected readonly tasks = signal(TASKS);
  protected readonly summary = computed(() => summarize(PROJECTS, this.tasks(), DEMO_DATE));
  protected readonly activity = ACTIVITY;
  protected readonly date = DEMO_DATE;

  protected projectName(id: string): string {
    return PROJECTS.find(project => project.id === id)?.name ?? 'Unknown project';
  }

  protected attentionLabel(task: Task): string {
    if (task.status === 'Blocked') return 'Blocked';
    return task.dueDate < DEMO_DATE ? 'Overdue' : 'Due today';
  }
}
