import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('table：空值渲染、空值排序与受控排序', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const emptyTable = page.locator('#table-empty .u-table');
  await expect(emptyTable.locator('tbody tr')).toHaveCount(5);
  const dashCount = await emptyTable
    .locator('tbody td')
    .evaluateAll((cells) => cells.filter((cell) => cell.textContent?.trim() === '—').length);
  expect(dashCount).toBe(6);
  await expect(emptyTable.locator('tbody tr').first().locator('td').nth(1)).toHaveText('—');
  await expect(emptyTable.locator('tbody tr').nth(2).locator('td').nth(1)).toHaveText('—');
  await expect(page.locator('#table-empty-log')).toHaveText('');

  const emptyScoreSort = emptyTable.locator('thead th').nth(1).getByRole('button');
  await emptyScoreSort.click();
  await expect(emptyTable.locator('thead th').nth(1)).toHaveAttribute('aria-sort', 'ascending');
  await expect(page.locator('#table-empty-log')).toHaveText('score:asc');
  await expect(emptyTable.locator('tbody tr').first().locator('td').first()).toHaveText('丁');
  await expect(emptyTable.locator('tbody tr').nth(1).locator('td').first()).toHaveText('戊');

  await emptyScoreSort.click();
  await expect(emptyTable.locator('thead th').nth(1)).toHaveAttribute('aria-sort', 'descending');
  await expect(page.locator('#table-empty-log')).toHaveText('score:desc');
  await expect(emptyTable.locator('tbody tr').first().locator('td').first()).toHaveText('戊');

  await emptyScoreSort.click();
  await expect(emptyTable.locator('thead th').nth(1)).toHaveAttribute('aria-sort', 'none');
  await expect(page.locator('#table-empty-log')).toHaveText(':null');
  await expect(emptyTable.locator('tbody tr').first().locator('td').first()).toHaveText('甲');

  await emptyScoreSort.click();
  await expect(emptyTable.locator('thead th').nth(1)).toHaveAttribute('aria-sort', 'ascending');
  await expect(page.locator('#table-empty-log')).toHaveText('score:asc');
  await captureStep(page, testInfo, '01-table-empty-sort', { selector: '#table-empty' });

  const controlled = page.locator('#table-sort-controlled .u-table');
  await expect(page.locator('#table-ctrl-sort-log')).toHaveText('score|null');
  const controlledScoreSort = controlled.locator('thead th').nth(1).getByRole('button');
  const controlledNameSort = controlled.locator('thead th').nth(0).getByRole('button');

  await controlledScoreSort.click();
  await expect(page.locator('#table-ctrl-sort-log')).toHaveText('score|asc');
  await expect(controlled.locator('thead th').nth(1)).toHaveAttribute('aria-sort', 'ascending');
  await expect(controlled.locator('tbody tr').first().locator('td').first()).toHaveText('丁');

  await controlledScoreSort.click();
  await expect(page.locator('#table-ctrl-sort-log')).toHaveText('score|desc');
  await expect(controlled.locator('thead th').nth(1)).toHaveAttribute('aria-sort', 'descending');
  await expect(controlled.locator('tbody tr').first().locator('td').first()).toHaveText('戊');

  await controlledNameSort.click();
  await expect(page.locator('#table-ctrl-sort-log')).toHaveText('name|asc');
  await expect(controlled.locator('thead th').nth(0)).toHaveAttribute('aria-sort', 'ascending');

  await controlledNameSort.click();
  await expect(page.locator('#table-ctrl-sort-log')).toHaveText('name|desc');
  await expect(controlled.locator('thead th').nth(0)).toHaveAttribute('aria-sort', 'descending');

  await controlledNameSort.click();
  await expect(page.locator('#table-ctrl-sort-log')).toHaveText('|null');
  await expect(controlled.locator('thead th').nth(0)).toHaveAttribute('aria-sort', 'none');

  await page.locator('#table-ctrl-sort-name').click();
  await expect(page.locator('#table-ctrl-sort-log')).toHaveText('name|asc');
  await expect(controlled.locator('thead th').nth(0)).toHaveAttribute('aria-sort', 'ascending');
  await page.locator('#table-ctrl-sort-desc').click();
  await expect(page.locator('#table-ctrl-sort-log')).toHaveText('name|desc');
  await expect(controlled.locator('thead th').nth(0)).toHaveAttribute('aria-sort', 'descending');
  await captureStep(page, testInfo, '02-table-controlled-sort', {
    selector: '#table-sort-controlled',
  });

  expect(errors).toEqual([]);
});

test('table：无控选择与受控选择', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const uncontrolled = page.locator('#table-select-uncontrolled .u-table');
  const uncontrolledLog = page.locator('#table-uncontrolled-log');
  const headerCheckbox = uncontrolled.locator('thead .u-checkbox');
  await expect(uncontrolledLog).toHaveText('|');
  await expect(uncontrolled.locator('tbody tr').nth(0).locator('.u-checkbox__input')).toBeChecked();
  await expect(headerCheckbox.locator('.u-checkbox__input')).toHaveJSProperty(
    'indeterminate',
    true,
  );

  const rowTwo = uncontrolled.locator('tbody tr').nth(1);
  await rowTwo.locator('.u-checkbox').click();
  await expect(uncontrolledLog).toHaveText('1,2|应用一,应用二');
  await expect(rowTwo.locator('.u-checkbox__input')).toBeChecked();
  await expect(uncontrolled.locator('tbody tr').nth(0).locator('.u-checkbox__input')).toBeChecked();

  await rowTwo.locator('.u-checkbox').click();
  await expect(uncontrolledLog).toHaveText('1|应用一');
  await expect(rowTwo.locator('.u-checkbox__input')).not.toBeChecked();

  await headerCheckbox.click();
  await expect(uncontrolledLog).toHaveText('1,2,3|应用一,应用二,应用三');
  await expect(headerCheckbox.locator('.u-checkbox__input')).toBeChecked();
  await expect(uncontrolled.locator('tbody .u-checkbox__input:checked')).toHaveCount(3);

  await headerCheckbox.click();
  await expect(uncontrolledLog).toHaveText('|');
  await expect(headerCheckbox.locator('.u-checkbox__input')).not.toBeChecked();
  await expect(uncontrolled.locator('tbody .u-checkbox__input:checked')).toHaveCount(0);

  await uncontrolled.locator('tbody tr').nth(0).locator('.u-checkbox').click();
  await expect(uncontrolledLog).toHaveText('1|应用一');
  await captureStep(page, testInfo, '03-table-uncontrolled-select', {
    selector: '#table-select-uncontrolled',
  });

  const controlled = page.locator('#table-select-controlled .u-table');
  const controlledLog = page.locator('#table-controlled-log');
  const controlledHeader = controlled.locator('thead .u-checkbox');
  await expect(controlledLog).toHaveText('2|应用二');
  await expect(controlled.locator('tbody tr').nth(1).locator('.u-checkbox__input')).toBeChecked();
  await expect(controlledHeader.locator('.u-checkbox__input')).toHaveJSProperty(
    'indeterminate',
    true,
  );

  await controlled.locator('tbody tr').nth(0).locator('.u-checkbox').click();
  await expect(controlledLog).toHaveText('2,1|应用一,应用二');
  await expect(controlled.locator('tbody tr').nth(0).locator('.u-checkbox__input')).toBeChecked();
  await expect(controlled.locator('tbody tr').nth(1).locator('.u-checkbox__input')).toBeChecked();

  await page.locator('#table-set-controlled-keys').click();
  await expect(controlledLog).toHaveText('1,3|应用一,应用三');
  await expect(controlled.locator('tbody tr').nth(0).locator('.u-checkbox__input')).toBeChecked();
  await expect(
    controlled.locator('tbody tr').nth(1).locator('.u-checkbox__input'),
  ).not.toBeChecked();
  await expect(controlled.locator('tbody tr').nth(2).locator('.u-checkbox__input')).toBeChecked();

  await page.locator('#table-clear-controlled-keys').click();
  await expect(controlledLog).toHaveText('|');
  await expect(controlled.locator('tbody .u-checkbox__input:checked')).toHaveCount(0);
  await expect(controlledHeader.locator('.u-checkbox__input')).not.toBeChecked();

  await controlled.locator('tbody tr').nth(2).locator('.u-checkbox').click();
  await expect(controlledLog).toHaveText('3|应用三');
  await expect(controlled.locator('tbody tr').nth(2).locator('.u-checkbox__input')).toBeChecked();
  await controlled.locator('tbody tr').nth(2).locator('.u-checkbox').click();
  await expect(controlledLog).toHaveText('|');
  await captureStep(page, testInfo, '04-table-controlled-select', {
    selector: '#table-select-controlled',
  });

  expect(errors).toEqual([]);
});
