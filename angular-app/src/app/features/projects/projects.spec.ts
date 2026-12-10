import { filterProjects } from './projects';

describe('project directory filters', () => {
  const rows = [
    { id: 'a', name: 'Website redesign', owner: 'Alex', done: 2, total: 4, percent: 50, status: 'Needs attention' as const },
    { id: 'b', name: 'API integration', owner: 'Sam', done: 4, total: 4, percent: 100, status: 'Complete' as const },
  ];
  it('filters by name or owner, case-insensitively', () => {
    expect(filterProjects(rows, ' SAM ', 'all').map(row => row.id)).toEqual(['b']);
    expect(filterProjects(rows, 'website', 'all').map(row => row.id)).toEqual(['a']);
  });
  it('combines text and status filters and handles no results', () => {
    expect(filterProjects(rows, '', 'attention').map(row => row.id)).toEqual(['a']);
    expect(filterProjects(rows, 'Sam', 'attention')).toEqual([]);
  });
});
