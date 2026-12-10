import { analyze } from './analytics-data';
import { PROJECTS, TASKS, DEMO_DATE } from '../../core/workspace/demo-data';
describe('workspace analytics', () => {
  it('computes totals and distributions from the demo records', () => {
    const data = analyze(PROJECTS, TASKS, DEMO_DATE);
    expect([data.total, data.completed, data.rate, data.blocked, data.overdue]).toEqual([12, 6, 50, 1, 1]);
    expect(data.statuses.map(item => item.value)).toEqual([2, 3, 1, 6]);
    expect(data.deadlines.map(item => item.value)).toEqual([1, 1, 4]);
    expect(data.priorities.map(item => item.value)).toEqual([0, 6, 0, 0]);
  });
  it('handles empty selection and recomputes after status changes', () => {
    expect(analyze([], [], DEMO_DATE).rate).toBe(0);
    const changed = TASKS.map(task => task.id === 'T-01' ? { ...task, status: 'Done' as const } : task);
    expect(analyze(PROJECTS, changed, DEMO_DATE).completed).toBe(7);
    expect(analyze(PROJECTS, changed, DEMO_DATE).overdue).toBe(0);
  });
});
