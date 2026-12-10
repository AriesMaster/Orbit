import { Project, Task, TaskStatus, TaskPriority } from '../../core/workspace/demo-data';
const statuses: readonly TaskStatus[] = ['To do', 'In progress', 'Blocked', 'Done'];
const priorities: readonly TaskPriority[] = ['Low', 'Medium', 'High', 'Urgent'];

export function analyze(projects: readonly Project[], tasks: readonly Task[], date: string) {
  const open = tasks.filter(task => task.status !== 'Done');
  const completed = tasks.length - open.length;
  return {
    total: tasks.length, completed, rate: tasks.length ? Math.round(completed / tasks.length * 100) : 0,
    blocked: open.filter(task => task.status === 'Blocked').length,
    overdue: open.filter(task => task.dueDate < date).length,
    statuses: statuses.map(name => ({ name, value: tasks.filter(task => task.status === name).length })),
    priorities: priorities.map(name => ({ name, value: open.filter(task => (task.priority ?? 'Medium') === name).length })),
    projects: projects.map(project => {
      const records = tasks.filter(task => task.projectId === project.id);
      const done = records.filter(task => task.status === 'Done').length;
      return { name: project.name, done, open: records.length - done };
    }),
    deadlines: [
      { name: 'Overdue', value: open.filter(task => task.dueDate < date).length },
      { name: 'Due today', value: open.filter(task => task.dueDate === date).length },
      { name: 'Upcoming', value: open.filter(task => task.dueDate > date).length },
    ],
  };
}
