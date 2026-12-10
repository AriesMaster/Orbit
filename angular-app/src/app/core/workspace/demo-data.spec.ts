import { DEMO_DATE, PROJECTS, TASKS, summarize } from './demo-data';

describe('workspace summary', () => {
  it('derives counts, deadlines and project progress from the same records', () => {
    const result = summarize(PROJECTS, TASKS, DEMO_DATE);
    expect(result.activeProjects).toBe(3);
    expect(result.openTasks).toBe(6);
    expect(result.completedTasks).toBe(6);
    expect(result.overdueTasks).toBe(1);
    expect(result.attention.map(task => task.id)).toEqual(['T-01', 'T-05', 'T-09']);
    expect(result.progress.map(project => project.percent)).toEqual([50, 25, 75]);
  });

  it('handles an empty workspace', () => {
    expect(summarize([], [], DEMO_DATE)).toEqual({
      activeProjects: 0, openTasks: 0, completedTasks: 0, overdueTasks: 0, attention: [], progress: [],
    });
  });
});
