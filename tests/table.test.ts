import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { describe, expect, it } from 'vitest';

import { UTable } from '../src';

const columns = [
  { key: 'name', title: '应用' },
  { key: 'version', title: '版本' },
];

const rows = [
  { id: 1, name: 'Hub', version: '0.1.0' },
  { id: 2, name: 'Launcher', version: '0.1.0' },
];

describe('UTable', () => {
  it('渲染表头与行数据', () => {
    const wrapper = mount(UTable, { props: { columns, rows, rowKey: 'id' } });
    expect(wrapper.findAll('th').map((cell) => cell.text())).toEqual(['应用', '版本']);
    expect(wrapper.findAll('tbody tr')).toHaveLength(2);
    expect(wrapper.text()).toContain('Launcher');
  });

  it('单元格插槽可自定义内容', () => {
    const wrapper = mount(UTable, {
      props: { columns, rows },
      slots: { cell: ({ value }) => h('b', { class: 'custom' }, String(value)) },
    });
    expect(wrapper.findAll('.custom')).toHaveLength(4);
  });

  it('空数据展示插槽文案', () => {
    const wrapper = mount(UTable, {
      props: { columns, rows: [], emptyText: '暂无数据' },
    });
    expect(wrapper.find('.u-table__empty').text()).toBe('暂无数据');
  });

  it('空数据默认使用内置本地化文案', () => {
    const zh = mount(UTable, { props: { columns, rows: [] } });
    expect(zh.find('.u-table__empty').text()).toBe('暂无数据');

    const en = mount(UiloConfigProvider, {
      props: { config: { locale: enUS, localeName: 'en-US' } },
      slots: { default: () => h(UTable, { columns, rows: [] }) },
    });
    expect(en.find('.u-table__empty').text()).toBe('No data');
  });

  it('加载状态与样式类名', () => {
    const wrapper = mount(UTable, {
      props: { columns, rows, loading: true, striped: true, bordered: true, size: 'sm' },
    });
    expect(wrapper.attributes('aria-busy')).toBe('true');
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['is-striped', 'is-bordered', 'u-table--sm']),
    );
  });

  it('点击表头按升序、降序、取消循环排序', async () => {
    const sortColumns = [
      { key: 'name', title: '应用', sortable: true },
      { key: 'count', title: '数量', sortable: true },
    ];
    const sortRows = [
      { id: 1, name: 'b', count: 2 },
      { id: 2, name: 'a', count: 10 },
    ];
    const wrapper = mount(UTable, {
      props: { columns: sortColumns, rows: sortRows, rowKey: 'id' },
    });

    const button = () => wrapper.findAll('th')[1].find('button');
    await button().trigger('click');
    expect(wrapper.findAll('tbody tr').map((row) => row.text())).toEqual(['b2', 'a10']);
    expect(wrapper.findAll('th')[1].attributes('aria-sort')).toBe('ascending');

    await button().trigger('click');
    expect(wrapper.findAll('tbody tr').map((row) => row.text())).toEqual(['a10', 'b2']);
    expect(wrapper.findAll('th')[1].attributes('aria-sort')).toBe('descending');

    await button().trigger('click');
    expect(wrapper.findAll('tbody tr').map((row) => row.text())).toEqual(['b2', 'a10']);
    expect(wrapper.findAll('th')[1].attributes('aria-sort')).toBe('none');
    expect(wrapper.emitted('sort-change')?.[2]).toEqual([{ key: '', order: null }]);
  });

  it('默认排序与受控排序字段', () => {
    const sortColumns = [
      { key: 'name', title: '应用', sortable: true },
      { key: 'count', title: '数量', sortable: true },
    ];
    const wrapper = mount(UTable, {
      props: {
        columns: sortColumns,
        rows: [
          { name: 'b', count: 2 },
          { name: 'a', count: 10 },
        ],
        defaultSortKey: 'count',
        defaultSortOrder: 'desc',
      },
    });
    expect(wrapper.findAll('tbody tr').map((row) => row.text())).toEqual(['a10', 'b2']);
  });

  it('选择行与全选发出选中 key 与行数据', async () => {
    const wrapper = mount(UTable, {
      props: { columns, rows, rowKey: 'id', selectable: true },
    });

    const inputs = () => wrapper.findAll('input[type="checkbox"]');
    await inputs()[1].setValue(true);
    expect(wrapper.emitted('update:selectedKeys')?.[0]).toEqual([[1]]);
    expect(wrapper.emitted('selection-change')?.[0]).toEqual([[1], [rows[0]]]);

    await inputs()[0].setValue(true);
    expect(wrapper.emitted('update:selectedKeys')?.at(-1)).toEqual([[1, 2]]);
    expect(wrapper.emitted('selection-change')?.at(-1)).toEqual([[1, 2], rows]);
  });

  it('受控 selectedKeys 变化时同步选中行', async () => {
    const wrapper = mount(UTable, {
      props: { columns, rows, rowKey: 'id', selectable: true, selectedKeys: [1] },
    });
    expect(wrapper.findAll('tbody tr')[0]!.classes()).toContain('is-selected');
    await wrapper.setProps({ selectedKeys: [2] });
    const tableRows = wrapper.findAll('tbody tr');
    expect(tableRows[0]!.classes()).not.toContain('is-selected');
    expect(tableRows[1]!.classes()).toContain('is-selected');
  });

  it('受控排序字段变化时更新内部排序状态', async () => {
    const sortColumns = [
      { key: 'name', title: '应用', sortable: true },
      { key: 'count', title: '数量', sortable: true },
    ];
    const sortRows = [
      { id: 1, name: 'b', count: 2 },
      { id: 2, name: 'a', count: 10 },
    ];
    const wrapper = mount(UTable, {
      props: { columns: sortColumns, rows: sortRows, rowKey: 'id' },
    });
    await wrapper.setProps({ sortKey: 'name' });
    expect(wrapper.findAll('tbody tr').map((row) => row.text())).toEqual(['a10', 'b2']);
    await wrapper.setProps({ sortKey: undefined });
    expect(wrapper.findAll('tbody tr').map((row) => row.text())).toEqual(['a10', 'b2']);
    await wrapper.setProps({ sortOrder: 'desc' });
    expect(wrapper.findAll('tbody tr').map((row) => row.text())).toEqual(['b2', 'a10']);
    await wrapper.setProps({ sortOrder: undefined });
    expect(wrapper.findAll('tbody tr').map((row) => row.text())).toEqual(['b2', 'a10']);
  });

  it('支持字符串与日期排序', async () => {
    const valueColumns = [
      { key: 'name', title: '名称', sortable: true },
      { key: 'date', title: '日期', sortable: true },
    ];
    const valueRows = [
      { id: 1, name: 'b', date: new Date('2026-01-01T00:00:00Z') },
      { id: 2, name: 'a', date: new Date('2026-01-02T00:00:00Z') },
    ];
    const wrapper = mount(UTable, {
      props: { columns: valueColumns, rows: valueRows, rowKey: 'id' },
    });
    const names = () => wrapper.findAll('tbody tr').map((row) => row.findAll('td')[0]!.text());
    await wrapper.findAll('th')[0]!.find('button').trigger('click');
    expect(names()).toEqual(['a', 'b']);
    await wrapper.findAll('th')[1]!.find('button').trigger('click');
    expect(names()).toEqual(['b', 'a']);
  });

  it('排序时空值排在末尾', async () => {
    const valueColumns = [{ key: 'value', title: '值', sortable: true }];
    const valueRows = [
      { id: 1, value: null },
      { id: 2, value: 'b' },
      { id: 3, value: '' },
      { id: 4, value: 'a' },
    ];
    const wrapper = mount(UTable, {
      props: { columns: valueColumns, rows: valueRows, rowKey: 'id' },
    });
    await wrapper.findAll('th')[0]!.find('button').trigger('click');
    expect(wrapper.findAll('tbody tr').map((row) => row.find('td').text())).toEqual([
      'a',
      'b',
      '—',
      '—',
    ]);
  });

  it('取消勾选单行与取消全选', async () => {
    const rowWrapper = mount(UTable, {
      props: {
        columns,
        rows,
        rowKey: 'id',
        selectable: true,
        defaultSelectedKeys: [1, 2],
      },
    });
    await rowWrapper.findAll('input[type="checkbox"]')[1]!.setValue(false);
    expect(rowWrapper.emitted('update:selectedKeys')?.[0]).toEqual([[2]]);
    expect(rowWrapper.emitted('selection-change')?.[0]).toEqual([[2], [rows[1]]]);

    const allWrapper = mount(UTable, {
      props: {
        columns,
        rows,
        rowKey: 'id',
        selectable: true,
        defaultSelectedKeys: [1, 2],
      },
    });
    await allWrapper.findAll('input[type="checkbox"]')[0]!.setValue(false);
    expect(allWrapper.emitted('update:selectedKeys')?.[0]).toEqual([[]]);
    expect(allWrapper.emitted('selection-change')?.[0]).toEqual([[], []]);
  });

  it('排序方向为空时点击表头回到升序', async () => {
    const sortColumns = [{ key: 'name', title: '应用', sortable: true }];
    const sortRows = [
      { id: 1, name: 'b' },
      { id: 2, name: 'a' },
    ];
    const wrapper = mount(UTable, {
      props: {
        columns: sortColumns,
        rows: sortRows,
        rowKey: 'id',
        sortKey: 'name',
        sortOrder: null,
      },
    });
    await wrapper.findAll('th')[0]!.find('button').trigger('click');
    expect(wrapper.emitted('update:sortKey')?.[0]).toEqual(['name']);
    expect(wrapper.emitted('update:sortOrder')?.[0]).toEqual(['asc']);
    expect(wrapper.emitted('sort-change')?.[0]).toEqual([{ key: 'name', order: 'asc' }]);
    await wrapper.setProps({ sortOrder: 'asc' });
    expect(wrapper.findAll('tbody tr').map((row) => row.text())).toEqual(['a', 'b']);
  });

  it('固定表头、加载骨架与空态跨列', () => {
    const loading = mount(UTable, {
      props: {
        columns,
        rows,
        loading: true,
        loadingRows: 2,
        stickyHeader: true,
        maxHeight: 200,
        selectable: true,
      },
    });
    expect(loading.find('.u-table').classes()).toContain('is-sticky');
    expect(loading.find('.u-table').attributes('style')).toContain(
      'max-height: calc(200 * var(--uilo-unit))',
    );
    expect(loading.findAll('.u-table__skeleton')).toHaveLength(2);
    expect(loading.find('.u-table__status').text()).toBe('加载中…');

    const empty = mount(UTable, { props: { columns, rows: [], selectable: true } });
    expect(empty.find('.u-table__empty td').attributes('colspan')).toBe('3');
  });
});
