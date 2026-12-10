import { Project, Task } from '../../core/workspace/demo-data';

export function searchWorkspace(projects: readonly Project[], tasks: readonly Task[], query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (text: string) => terms.length > 0 && terms.every(term => text.toLowerCase().includes(term));
  const names = new Map(projects.map(project => [project.id, project.name]));
  return {
    projects: projects.filter(project => matches(project.name + ' ' + project.owner)),
    tasks: tasks.filter(task => matches([task.id, task.title, task.description ?? '', task.status, task.priority ?? 'Medium', names.get(task.projectId) ?? ''].join(' '))),
  };
}
