import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('table：示例渲染、排序、选择、固定表头与状态', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  await expect(page.locator('#app tbody tr')).toHaveCount(3);
  await captureStep(page, testInfo, '01-entry');

  const sort = page.locator('#sort');
  await expect(sort.locator('tbody tr').first()).toContainText('Uilo Admin');
  const nameSort = sort.locator('th').nth(0).getByRole('button');
  await nameSort.click();
  await expect(sort.locator('tbody tr').first()).toContainText('Uilo Admin');
  await expect(sort.locator('.demo-hint')).toContainText('应用 · 升序');
  await nameSort.click();
  await expect(sort.locator('tbody tr').first()).toContainText('Uilo Studio');
  await expect(sort.locator('th').nth(0)).toHaveAttribute('aria-sort', 'descending');
  await captureStep(page, testInfo, '02-sort');

  const selection = page.locator('#selection');
  await expect(selection.getByRole('checkbox', { name: '全选' })).toHaveCount(1);
  await expect(selection.locator('.demo-hint')).toContainText('已选择 2 项');
  await expect(selection.locator('.demo-hint')).toContainText('Uilo Hub、Uilo Admin');
  await selection.locator('thead .u-checkbox').click();
  await expect(selection.locator('.demo-hint')).toContainText('已选择 4 项');
  await selection.locator('tbody tr').nth(1).locator('.u-checkbox').click();
  await expect(selection.locator('.demo-hint')).toContainText('已选择 3 项');
  await captureStep(page, testInfo, '03-selection');

  const sticky = page.locator('#sticky');
  await expect(sticky.locator('.u-table')).toHaveClass(/is-sticky/);
  await expect(sticky.locator('thead th').first()).toHaveCSS('position', 'sticky');
  await sticky.locator('.u-table').evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await expect(sticky.locator('thead th').first()).toHaveCSS('position', 'sticky');
  await captureStep(page, testInfo, '04-sticky');

  const states = page.locator('#states');
  await expect(states.locator('.u-table__skeleton')).toHaveCount(3);
  await expect(states.locator('.u-table__status')).toHaveText('加载中…');
  await expect(states.locator('.demo-empty')).toContainText('还没有应用');
  await captureStep(page, testInfo, '05-states');

  expect(errors).toEqual([]);
});
