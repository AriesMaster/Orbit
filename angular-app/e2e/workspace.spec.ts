import { expect, test } from '@playwright/test';

test('overview and project directory show consistent seeded data', async ({ page }) => {
  await page.goto('/overview');
  await expect(page.getByRole('heading', { name: 'Workspace overview' })).toBeVisible();
  await page.goto('/projects');
  await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search projects by name or owner' }).fill('API');
  await expect(page.getByText('1 of 3 projects')).toBeVisible();
  await expect(page.getByRole('row').filter({ has: page.getByText('API integration', { exact: true }) })).toBeVisible();
  await expect(page.getByRole('row').filter({ has: page.getByText('Website redesign', { exact: true }) })).toHaveCount(0);
});

test('task status changes persist and update dashboard', async ({ page }) => {
  await page.goto('/tasks');
  await page.getByRole('button', { name: 'List', exact: true }).click();
  await expect(page.getByRole('combobox', { name: 'Status for Review homepage' })).toHaveValue('In progress');
  await page.getByRole('combobox', { name: 'Status for Review homepage' }).selectOption('Done');
  await expect(page.getByRole('status')).toContainText('Review homepage moved to Done');
  await page.reload();
  await page.getByRole('button', { name: 'List', exact: true }).click();
  await expect(page.getByRole('combobox', { name: 'Status for Review homepage' })).toHaveValue('Done');
  await page.goto('/overview');
  await expect(page.locator('orbit-metric-card').filter({ hasText: 'Completed tasks' }).locator('strong')).toHaveText('7');
});

test('create and edit a task using the drawer', async ({ page }) => {
  await page.goto('/tasks');
  await page.getByRole('button', { name: 'New task', exact: true }).click();
  await page.getByLabel('Task title').fill('Browser test task');
  await page.getByLabel('Due date').fill('2026-12-18');
  await page.getByRole('button', { name: 'Create task', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Browser test task', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Browser test task', exact: true }).click();
  await page.getByLabel('Task title').fill('Updated browser task');
  await page.getByRole('button', { name: 'Save changes', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Updated browser task', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Updated browser task', exact: true }).click();
  await page.getByRole('button', { name: 'Delete task', exact: true }).click();
  await page.getByRole('button', { name: 'Confirm delete', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Updated browser task', exact: true })).toHaveCount(0);
});

test('global search opens matching task editor', async ({ page }) => {
  await page.goto('/overview');
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('searchbox', { name: 'Search projects and tasks' })).toBeFocused();
  await page.getByRole('searchbox', { name: 'Search projects and tasks' }).fill('API blocked');
  await page.getByRole('link', { name: /Resolve API timeout/ }).click();
  await expect(page.getByLabel('Task title')).toHaveValue('Resolve API timeout');
});

test('analytics and settings reflect current state', async ({ page }) => {
  await page.goto('/analytics');
  await expect(page.getByRole('heading', { name: 'Workspace analytics' })).toBeVisible();
  await expect(page.locator('orbit-metric-card').filter({ hasText: 'Total tasks' }).locator('strong')).toHaveText('12');
  await page.goto('/settings');
  await page.getByRole('radio', { name: /dark/i }).check();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.getByRole('radio', { name: /dark/i })).toBeChecked();
  await page.goto('/tasks');
  await page.getByRole('button', { name: 'List', exact: true }).click();
  await page.getByRole('combobox', { name: 'Status for Review homepage' }).selectOption('Done');
  await page.goto('/settings');
  await page.getByRole('button', { name: 'Reset demo', exact: true }).click();
  await page.getByRole('button', { name: 'Confirm reset', exact: true }).click();
  await page.goto('/overview');
  await expect(page.locator('orbit-metric-card').filter({ hasText: 'Completed tasks' }).locator('strong')).toHaveText('6');
});

test('analytics renders charts on demand and preserves accessible values', async ({ page }) => {
  await page.goto('/analytics');
  await expect(page.getByRole('heading', { name: 'Workspace analytics' })).toBeVisible();
  const panel = page.locator('.panel').filter({ has: page.getByRole('heading', { name: 'Task status', exact: true }) });
  await expect(panel.locator('dl')).toContainText('Done');
  await panel.scrollIntoViewIfNeeded();
  await expect(panel.locator('orbit-chart-view svg').first()).toBeVisible({ timeout: 15000 });
  await page.getByRole('combobox', { name: 'Project', exact: true }).selectOption('api');
  await expect(page.locator('orbit-metric-card').filter({ hasText: 'Total tasks' }).locator('strong')).toHaveText('4');
  await expect(panel.locator('dl').getByText('Blocked', { exact: true })).toBeVisible();
});

test('project task details open the matching editor', async ({ page }) => {
  await page.goto('/projects?project=api');
  await expect(page.getByRole('heading', { name: 'API integration · Tasks' })).toBeVisible();
  await page.getByRole('link', { name: 'Resolve API timeout', exact: true }).click();
  await expect(page.getByLabel('Task title')).toHaveValue('Resolve API timeout');
});
