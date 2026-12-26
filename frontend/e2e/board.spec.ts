import { expect, test } from '@playwright/test';

test('renders the seeded five-column board', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Product launch plan' })).toBeVisible();
  await expect(page.getByRole('region')).toHaveCount(5);
  await expect(page.getByText('Research competitor workflows')).toBeVisible();
});

test('adds, renames and deletes a task', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'New task' }).click();
  await page.getByLabel('Title').fill('Prepare launch checklist');
  await page.getByLabel('Details').fill('Confirm the final release steps.');
  await page.getByRole('dialog').getByRole('button', { name: 'Add task' }).click();
  await expect(page.getByText('Prepare launch checklist')).toBeVisible();

  await page.getByRole('button', { name: 'Rename Backlog' }).click();
  await page.getByRole('textbox', { name: 'Column name' }).fill('Ideas');
  await page.getByRole('textbox', { name: 'Column name' }).press('Enter');
  await expect(page.getByRole('region', { name: 'Ideas column' })).toBeVisible();

  await page.getByRole('button', { name: 'Delete Prepare launch checklist', exact: true }).click();
  await expect(page.getByText('Prepare launch checklist')).toHaveCount(0);
});

test('moves a task between columns with drag and drop', async ({ page }) => {
  await page.goto('/');
  const card = page.getByRole('button', { name: /Task Research competitor workflows/ });
  const source = await card.boundingBox();
  const target = await page.getByRole('region', { name: 'Done column' }).boundingBox();
  if (!source || !target) throw new Error('Could not locate drag source or target.');
  await page.mouse.move(source.x + source.width / 2, source.y + source.height / 2);
  await page.mouse.down();
  await page.mouse.move(target.x + target.width / 2, target.y + target.height / 2, { steps: 10 });
  await page.waitForTimeout(200);
  await page.mouse.up();
  await expect(page.getByRole('region', { name: 'Done column' })).toContainText('Research competitor workflows');
});
