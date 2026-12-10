import { TestBed } from '@angular/core/testing';
import { restoreTasks, restoreWorkspace, WorkspaceStore } from './workspace-store';

describe('workspace state', () => {
  const key = 'orbit.tasks.v2';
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
    expect(restoreWorkspace(localStorage.getItem(key)).find(task => task.id === 'T-01')?.status).toBe('Done');
    expect(store.move('T-01', 'Done')).toBe(false);
    expect(store.move('unknown', 'Done')).toBe(false);
  });
  it('creates, edits and deletes tasks and persists an empty list', () => {
    const store = TestBed.inject(WorkspaceStore);
    const draft = { title: 'New task', projectId: 'web', status: 'To do' as const, dueDate: '2026-12-15', priority: 'High' as const, description: 'Demo' };
    expect(store.create({ ...draft, title: ' ' })).toBeNull();
    expect(store.create({ ...draft, dueDate: '2026-02-30' })).toBeNull();
    const task = store.create(draft);
    expect(task).not.toBeNull();
    if (!task) throw new Error('Expected a task');
    expect(store.edit(task.id, { ...draft, title: 'Updated task' })).toBe(true);
    expect(restoreWorkspace(localStorage.getItem(key)).find(item => item.id === task.id)?.title).toBe('Updated task');
    expect(store.remove(task.id)).toBe(true);
    expect(restoreWorkspace(localStorage.getItem(key)).some(item => item.id === task.id)).toBe(false);
    expect(restoreWorkspace('[]')).toEqual([]);
    expect(restoreWorkspace(null, '{"T-01":"Done"}').find(item => item.id === 'T-01')?.status).toBe('Done');
  });
  it('exports the current workspace and restores original demo tasks', () => {
    const store = TestBed.inject(WorkspaceStore);
    store.move('T-01', 'Done');
    const snapshot = JSON.parse(store.exportJson());
    expect(snapshot.schemaVersion).toBe(1);
    expect(snapshot.tasks.find((task: { id: string }) => task.id === 'T-01').status).toBe('Done');
    store.resetDemo();
    expect(store.tasks().length).toBe(12);
    expect(store.tasks().find(task => task.id === 'T-01')?.status).toBe('In progress');
    expect(restoreWorkspace(localStorage.getItem(key)).length).toBe(12);
  });
});
