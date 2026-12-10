import { Project, Task } from '../../core/workspace/demo-data';

export type InsightKind = 'blocked' | 'overdue' | 'due-today' | 'priority' | 'progress';
export interface Insight {
  readonly id: string;
  readonly kind: InsightKind;
  readonly title: string;
  readonly detail: string;
  readonly taskIds: readonly string[];
}

export function buildInsights(projects: readonly Project[], tasks: readonly Task[], date: string): Insight[] {
  const open = tasks.filter(task => task.status !== 'Done');
  const results: Insight[] = [];
  const blocked = open.filter(task => task.status === 'Blocked');
  const overdue = open.filter(task => task.dueDate < date);
  const due = open.filter(task => task.dueDate === date);
  const urgent = open.filter(task => task.priority === 'Urgent' || task.priority === 'High');
  const add = (kind: InsightKind, title: string, detail: string, records: readonly Task[]) => {
    if (records.length) results.push({ id: kind, kind, title, detail, taskIds: records.map(task => task.id) });
  };
  add('blocked', 'Unblock outstanding work', 'Review the blockers before starting additional work.', blocked);
  add('overdue', 'Review overdue tasks', 'Confirm the remaining work and agree on realistic deadlines.', overdue);
  add('due-today', 'Check tasks due today', 'Confirm whether these tasks can be completed by the demo deadline.', due);
  add('priority', 'Prioritize high-impact work', 'Review high and urgent priority tasks before lower-priority work.', urgent);
  for (const project of projects) {
    const records = tasks.filter(task => task.projectId === project.id);
    const done = records.filter(task => task.status === 'Done').length;
    if (records.length && done === records.length) {
      results.push({ id: 'complete-' + project.id, kind: 'progress', title: project.name + ' is complete',
        detail: 'All current tasks are marked done. Review the deliverables before closing the project.', taskIds: [] });
    }
  }
  return results;
}
