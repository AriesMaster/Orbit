import { searchWorkspace } from './search-data';
import { PROJECTS, TASKS } from '../../core/workspace/demo-data';
describe('workspace search', () => {
  it('finds projects by owner and tasks by title, project and status', () => {
    expect(searchWorkspace(PROJECTS, TASKS, '  ALEX ').projects.map(item => item.id)).toEqual(['web']);
    expect(searchWorkspace(PROJECTS, TASKS, 'api blocked').tasks.map(item => item.id)).toEqual(['T-05']);
    expect(searchWorkspace(PROJECTS, TASKS, 'T-01').tasks.map(item => item.id)).toEqual(['T-01']);
  });
  it('searches task descriptions and handles empty queries', () => {
    expect(searchWorkspace(PROJECTS, [{ ...TASKS[0], description: 'Accessibility audit' }], 'accessibility').tasks.length).toBe(1);
    expect(searchWorkspace(PROJECTS, TASKS, '  ')).toEqual({ projects: [], tasks: [] });
    expect(searchWorkspace(PROJECTS, TASKS, 'nonexistent')).toEqual({ projects: [], tasks: [] });
  });
});
