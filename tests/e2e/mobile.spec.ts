import { expect, test } from '@playwright/test';

import {
  captureFor,
  checkLayout,
  checkSpecial,
  checkTouchAndFont,
  hasFontAudit,
  hasSpecialAudit,
  hasTouchAudit,
  openMobilePage,
} from '../../../../../tests/mobile/audit';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

test('移动端 · 布局：无横向溢出', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  await checkLayout(expect, page, 'table');
  await captureFor(page, testInfo, '.u-table', '01-layout');
});

test('移动端 · 触控与输入字号：≥44px / ≥16px', async ({ page }, testInfo) => {
  test.skip(!hasTouchAudit('table') && !hasFontAudit('table'), '该组件不包含可交互控件或输入');
  await openMobilePage(expect, page);
  await checkTouchAndFont(expect, page, 'table');
  await captureFor(page, testInfo, '.u-table', '02-touch');
});

test('移动端 · 组件专项行为', async ({ page }, testInfo) => {
  test.skip(!hasSpecialAudit('table'), '该组件无移动端专项行为');
  await openMobilePage(expect, page);
  await checkSpecial(expect, page, 'table');
  await captureFor(page, testInfo, '.u-table', '03-special');
});

test('移动端 · 卡片结构：首列标题、标签值、无残留底边', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  const result = await page.evaluate(() => {
    const rows = [...document.querySelectorAll<HTMLElement>('#app .u-table tbody tr')];
    const title = rows[0]?.querySelector<HTMLElement>('.u-table__cell--title');
    const meta = rows[0]?.querySelector<HTMLElement>(
      'td:not(.u-table__select, .u-table__cell--title)',
    );
    const striped = rows[1]?.querySelector<HTMLElement>(
      'td:not(.u-table__select, .u-table__cell--title)',
    );
    const last = rows.at(-1);
    return {
      rowCount: rows.length,
      titleText: title?.textContent?.trim() ?? '',
      titleBefore: title ? getComputedStyle(title, '::before').content : '',
      titleWeight: title ? Number.parseInt(getComputedStyle(title).fontWeight, 10) : 0,
      metaBefore: meta ? getComputedStyle(meta, '::before').content : '',
      stripedBackground: striped ? getComputedStyle(striped).backgroundColor : '',
      lastMarginBottom: last ? getComputedStyle(last).marginBottom : '',
    };
  });

  expect(result.rowCount).toBe(3);
  expect(result.titleText).toBe('Uilo Hub');
  expect(result.titleWeight, '首列未作为卡片标题').toBeGreaterThanOrEqual(600);
  expect(result.titleBefore, '标题列不应显示字段标签').toBe('none');
  expect(result.metaBefore, '其余列应显示字段标签').toContain('版本');
  expect(result.stripedBackground, '卡片模式不应保留斑马纹底色').toBe('rgba(0, 0, 0, 0)');
  expect(result.lastMarginBottom, '最后一张卡片不应残留底部外边距').toBe('0px');
  await captureFor(page, testInfo, '.u-table', '04-card-structure');
});
