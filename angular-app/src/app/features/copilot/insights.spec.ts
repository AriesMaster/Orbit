import { buildInsights } from './insights';
import { PROJECTS, TASKS, DEMO_DATE } from '../../core/workspace/demo-data';

describe('local workspace insights', () => {
  it('identifies actual blockers and deadlines', () => {
    const results = buildInsights(PROJECTS, TASKS, DEMO_DATE);
    expect(results.find(item => item.kind === 'blocked')?.taskIds).toEqual(['T-05']);
    expect(results.find(item => item.kind === 'overdue')?.taskIds).toEqual(['T-01']);
    expect(results.find(item => item.kind === 'due-today')?.taskIds).toEqual(['T-09']);
  });
  it('excludes completed tasks from risks and handles empty data', () => {
    expect(buildInsights([], [], DEMO_DATE)).toEqual([]);
    const completed = TASKS.map(task => ({ ...task, status: 'Done' as const }));
    expect(buildInsights(PROJECTS, completed, DEMO_DATE).every(item => item.kind === 'progress')).toBe(true);
  });
});
