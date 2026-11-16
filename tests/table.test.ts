import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { describe, expect, it } from 'vitest';

import UTable from '../src/UTable.vue';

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
});
