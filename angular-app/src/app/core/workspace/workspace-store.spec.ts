import { TestBed } from '@angular/core/testing';
import { restoreTasks, WorkspaceStore } from './workspace-store';

describe('workspace state', () => {
  const key = 'orbit.task-statuses.v1';
  beforeEach(() => localStorage.removeItem(key));
  afterEach(() => localStorage.removeItem(key));

  it('restores only valid statuses for known demo tasks', () => {
    const tasks = restoreTasks('{"T-01":"Done","T-02":"invalid","unknown":"Done"}');
    expect(tasks.find(task => task.id === 'T-01')?.status).toBe('Done');
    expect(tasks.find(task => task.id === 'T-02')?.status).toBe('Done');
    expect(tasks.length).toBe(12);
    expect(restoreTasks('{bad json').length).toBe(12);
  });

  it('moves a task, recalculates metrics and persists across reloads', () => {
    const store = TestBed.inject(WorkspaceStore);
    expect(store.move('T-01', 'Done')).toBe(true);
    expect(store.summary().completedTasks).toBe(7);
    expect(store.summary().overdueTasks).toBe(0);
    expect(store.summary().progress[0].percent).toBe(75);
    expect(restoreTasks(localStorage.getItem(key)).find(task => task.id === 'T-01')?.status).toBe('Done');
    expect(store.move('T-01', 'Done')).toBe(false);
    expect(store.move('unknown', 'Done')).toBe(false);
  });
});
