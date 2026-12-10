export type TaskStatus = 'To do' | 'In progress' | 'Blocked' | 'Done';

export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface Project {
  readonly id: string;
  readonly name: string;
  readonly owner: string;
}

export interface Task {
  readonly id: string;
  readonly projectId: string;
  readonly title: string;
  readonly status: TaskStatus;
  readonly dueDate: string;
  readonly priority?: TaskPriority;
  readonly description?: string;
}

export const DEMO_DATE = '2026-12-10';
export const PROJECTS: readonly Project[] = [
  { id: 'web', name: 'Website redesign', owner: 'Alex Morgan' },
  { id: 'api', name: 'API integration', owner: 'Sam Patel' },
  { id: 'design', name: 'Design system', owner: 'Jamie Lee' },
];

export const TASKS: readonly Task[] = [
  { id: 'T-01', projectId: 'web', title: 'Review homepage', status: 'In progress', dueDate: '2026-12-09' },
  { id: 'T-02', projectId: 'web', title: 'Navigation audit', status: 'Done', dueDate: '2026-12-07' },
  { id: 'T-03', projectId: 'web', title: 'Content inventory', status: 'Done', dueDate: '2026-12-08' },
  { id: 'T-04', projectId: 'web', title: 'Responsive layouts', status: 'To do', dueDate: '2026-12-16' },
  { id: 'T-05', projectId: 'api', title: 'Resolve API timeout', status: 'Blocked', dueDate: '2026-12-11' },
  { id: 'T-06', projectId: 'api', title: 'Define API contracts', status: 'Done', dueDate: '2026-12-05' },
  { id: 'T-07', projectId: 'api', title: 'Integration tests', status: 'In progress', dueDate: '2026-12-14' },
  { id: 'T-08', projectId: 'api', title: 'Review error handling', status: 'To do', dueDate: '2026-12-15' },
  { id: 'T-09', projectId: 'design', title: 'Confirm release scope', status: 'In progress', dueDate: '2026-12-10' },
  { id: 'T-10', projectId: 'design', title: 'Define color tokens', status: 'Done', dueDate: '2026-12-04' },
  { id: 'T-11', projectId: 'design', title: 'Create typography scale', status: 'Done', dueDate: '2026-12-06' },
  { id: 'T-12', projectId: 'design', title: 'Document spacing rules', status: 'Done', dueDate: '2026-12-08' },
];

export const ACTIVITY = [
  { id: 1, person: 'Alex', action: 'moved Navigation audit to Done', date: 'Dec 10' },
  { id: 2, person: 'Sam', action: 'updated the API integration deadline', date: 'Dec 9' },
  { id: 3, person: 'Jamie', action: 'completed the spacing rules', date: 'Dec 8' },
] as const;

export function summarize(projects: readonly Project[], tasks: readonly Task[], date: string) {
  const open = tasks.filter(task => task.status !== 'Done');
  const completed = tasks.length - open.length;
  const attention = open.filter(task => task.status === 'Blocked' || task.dueDate <= date);
  return {
    activeProjects: projects.filter(project => open.some(task => task.projectId === project.id)).length,
    openTasks: open.length,
    overdueTasks: open.filter(task => task.dueDate < date).length,
    completedTasks: completed,
    attention,
    progress: projects.map(project => {
      const items = tasks.filter(task => task.projectId === project.id);
      const done = items.filter(task => task.status === 'Done').length;
      return { ...project, total: items.length, done, percent: items.length ? Math.round(done / items.length * 100) : 0 };
    }),
  };
}
