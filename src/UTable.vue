<script lang="ts">
/** 表格列定义。
 * @en Table column definition. */
export interface TableColumn {
  /** 字段名。
   * @en Field key. */
  key: string;
  /** 列标题。
   * @en Column title. */
  title: string;
  /** 列宽，任意 CSS 长度。
   * @en Column width as a CSS length. */
  width?: string;
  /**
   * 对齐方式。
   * @default 'left'
   * @en Text alignment.
   */
  align?: 'left' | 'center' | 'right';
  /** 单行省略。
   * @default false
   * @en Truncate content with an ellipsis. */
  ellipsis?: boolean;
  /**
   * 是否可排序。
   * @default false
   * @en Whether the column is sortable.
   */
  sortable?: boolean;
}

/** 表格行数据。
 * @en Table row data. */
export type TableRow = Record<string, unknown>;

/** 排序方向。
 * @en Sort direction. */
export type TableSortOrder = 'asc' | 'desc';

/** 排序变化。
 * @en Sort change payload. */
export interface TableSortChange {
  /** 排序字段；空字符串表示取消排序。
   * @en Sort key; an empty string clears sorting. */
  key: string;
  /** 排序方向；`null` 表示取消排序。
   * @en Sort order; `null` clears sorting. */
  order: TableSortOrder | null;
}

/** 表格属性。
 * @en Table props. */
export interface Props {
  /** 列定义。
   * @en Column definitions. */
  columns: TableColumn[];
  /** 行数据。
   * @en Row data. */
  rows: TableRow[];
  /** 行唯一字段，未设置时使用索引。
   * @en Row key field; falls back to the row index. */
  rowKey?: string;
  /**
   * 尺寸。
   * @default 'md'
   * @en Control size.
   */
  size?: 'sm' | 'md';
  /** 斑马纹。
   * @default false
   * @en Alternate row background. */
  striped?: boolean;
  /** 显示外边框。
   * @default false
   * @en Show outer borders. */
  bordered?: boolean;
  /** 加载中。
   * @default false
   * @en Whether data is loading. */
  loading?: boolean;
  /** 空数据文案。
   * @default 内置“暂无数据”（随 locale）
   * @defaultEn Built-in "No data" (locale-aware)
   * @en Text shown when there are no rows; defaults to the current locale text. */
  emptyText?: string;
  /** 表格说明。
   * @en Table caption. */
  caption?: string;
  /** 显示选择列。
   * @default false
   * @en Show a selection column. */
  selectable?: boolean;
  /** 已选行 key。
   * @en Selected row keys; controlled. */
  selectedKeys?: (string | number)[];
  /** 默认已选行 key。
   * @en Default selected row keys; uncontrolled. */
  defaultSelectedKeys?: (string | number)[];
  /** 排序字段；传入时受控。
   * @en Sort key; controlled when provided. */
  sortKey?: string;
  /** 排序方向；传入时受控。
   * @en Sort order; controlled when provided. */
  sortOrder?: TableSortOrder | null;
  /** 默认排序字段。
   * @en Default sort key. */
  defaultSortKey?: string;
  /**
   * 默认排序方向。
   * @default 'asc'
   * @en Default sort order.
   */
  defaultSortOrder?: TableSortOrder;
  /**
   * 固定表头。
   * @default false
   * @en Keep the header visible while scrolling.
   */
  stickyHeader?: boolean;
  /** 最大高度，超出后纵向滚动。
   * @en Maximum height before vertical scrolling. */
  maxHeight?: string | number;
  /**
   * 加载骨架行数。
   * @default 3
   * @en Number of skeleton rows while loading.
   */
  loadingRows?: number;
}

/** 表格事件。
 * @en Table emits. */
export interface Emits {
  /** 已选行 key 变化。
   * @en Selected row keys changed. */
  'update:selectedKeys': [keys: (string | number)[]];
  /** 已选行变化。
   * @en Selected rows changed. */
  'selection-change': [keys: (string | number)[], rows: TableRow[]];
  /** 排序字段变化。
   * @en Sort key changed. */
  'update:sortKey': [key: string];
  /** 排序方向变化。
   * @en Sort order changed. */
  'update:sortOrder': [order: TableSortOrder | null];
  /** 排序变化。
   * @en Sort changed. */
  'sort-change': [change: TableSortChange];
}

/** 表格插槽。
 * @en Table slots. */
export interface Slots {
  /** 自定义单元格，scope 提供行、列、值与索引。
   * @en Custom cell with row, column, value and index scope. */
  cell: (scope: { row: TableRow; column: TableColumn; value: unknown; index: number }) => unknown;
  /** 自定义空状态。
   * @en Custom empty state. */
  empty: () => unknown;
}
</script>

<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
import { useComponentSize, useUiloLocale, useComponentProps } from '@uilo/kit-config';
import { px } from '@uilo/kit-unit';
import { computed, ref, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  rowKey: '',
  size: 'md',
  striped: false,
  bordered: false,
  loading: false,
  emptyText: '',
  caption: '',
  selectable: false,
  selectedKeys: undefined,
  defaultSelectedKeys: () => [],
  sortKey: undefined,
  sortOrder: undefined,
  maxHeight: undefined,
  defaultSortKey: '',
  defaultSortOrder: 'asc',
  stickyHeader: false,
  loadingRows: 3,
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UTable', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md'], 'UTable');
const { locale, localeName } = useUiloLocale();
defineSlots<Slots>();

interface IndexedRow {
  row: TableRow;
  index: number;
  key: string | number;
}

const keyOf = (row: TableRow, index: number, rowKey?: string): string | number => {
  const value = rowKey ? row[rowKey] : undefined;
  if (value === null || value === undefined) return index;
  return typeof value === 'string' || typeof value === 'number' ? value : String(value);
};

const textOf = (value: unknown): string =>
  value === null || value === undefined || value === '' ? '—' : String(value);

const innerSelectedKeys = ref<(string | number)[]>([
  ...(props.selectedKeys ?? props.defaultSelectedKeys),
]);
watch(
  () => props.selectedKeys,
  (value) => {
    if (value) innerSelectedKeys.value = [...value];
  },
  { deep: true },
);

const resolvedSelectedKeys = computed<(string | number)[]>(
  () => props.selectedKeys ?? innerSelectedKeys.value,
);

const indexedRows = computed<IndexedRow[]>(() =>
  props.rows.map((row, index) => ({ row, index, key: keyOf(row, index, props.rowKey) })),
);

const innerSortKey = ref(props.defaultSortKey);
const innerSortOrder = ref<TableSortOrder | null>(props.defaultSortOrder);
watch(
  () => props.sortKey,
  (value) => {
    if (value !== undefined) innerSortKey.value = value;
  },
);
watch(
  () => props.sortOrder,
  (value) => {
    if (value !== undefined) innerSortOrder.value = value;
  },
);

const resolvedSortKey = computed(() => props.sortKey ?? innerSortKey.value);
const resolvedSortOrder = computed<TableSortOrder | null>(() =>
  props.sortOrder !== undefined ? props.sortOrder : innerSortOrder.value,
);

const isEmptyValue = (value: unknown): boolean =>
  value === null || value === undefined || value === '';

const compareValues = (a: unknown, b: unknown): number => {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  return String(a).localeCompare(String(b), localeName.value, {
    numeric: true,
    sensitivity: 'base',
  });
};

const sortedRows = computed<IndexedRow[]>(() => {
  const key = resolvedSortKey.value;
  const order = resolvedSortOrder.value;
  const column = props.columns.find((item) => item.key === key);
  if (!key || !order || !column?.sortable) return indexedRows.value;

  const direction = order === 'asc' ? 1 : -1;
  const compare = (left: IndexedRow, right: IndexedRow): number => {
    const a = left.row[key];
    const b = right.row[key];
    if (isEmptyValue(a) || isEmptyValue(b)) {
      return isEmptyValue(a) ? (isEmptyValue(b) ? 0 : 1) : -1;
    }
    return compareValues(a, b) * direction;
  };
  return [...indexedRows.value].sort(compare);
});

const allSelected = computed(
  () =>
    props.selectable &&
    indexedRows.value.length > 0 &&
    indexedRows.value.every((item) => resolvedSelectedKeys.value.includes(item.key)),
);
const someSelected = computed(
  () =>
    props.selectable &&
    indexedRows.value.some((item) => resolvedSelectedKeys.value.includes(item.key)),
);

const isSelected = (item: IndexedRow): boolean => resolvedSelectedKeys.value.includes(item.key);

const rowsOfKeys = (keys: (string | number)[]): TableRow[] =>
  indexedRows.value.filter((item) => keys.includes(item.key)).map((item) => item.row);

const setSelectedKeys = (keys: (string | number)[]): void => {
  if (props.selectedKeys === undefined) innerSelectedKeys.value = keys;
  emit('update:selectedKeys', keys);
  emit('selection-change', keys, rowsOfKeys(keys));
};

const toggleRow = (item: IndexedRow, checked: boolean): void => {
  const next = checked
    ? [...new Set([...resolvedSelectedKeys.value, item.key])]
    : resolvedSelectedKeys.value.filter((key) => key !== item.key);
  setSelectedKeys(next);
};

const toggleAll = (checked: boolean): void => {
  const keys = indexedRows.value.map((item) => item.key);
  const next = checked
    ? [...new Set([...resolvedSelectedKeys.value, ...keys])]
    : resolvedSelectedKeys.value.filter((key) => !keys.includes(key));
  setSelectedKeys(next);
};

const toggleSort = (column: TableColumn): void => {
  if (!column.sortable) return;
  let nextOrder: TableSortOrder | null;
  if (resolvedSortKey.value !== column.key) nextOrder = 'asc';
  else if (resolvedSortOrder.value === 'asc') nextOrder = 'desc';
  else if (resolvedSortOrder.value === 'desc') nextOrder = null;
  else nextOrder = 'asc';

  const nextKey = nextOrder ? column.key : '';
  if (props.sortKey === undefined) innerSortKey.value = nextKey;
  if (props.sortOrder === undefined) innerSortOrder.value = nextOrder;
  emit('update:sortKey', nextKey);
  emit('update:sortOrder', nextOrder);
  emit('sort-change', { key: nextKey, order: nextOrder });
};

const ariaSort = (column: TableColumn): 'ascending' | 'descending' | 'none' | undefined => {
  if (!column.sortable) return undefined;
  if (resolvedSortKey.value !== column.key) return 'none';
  return resolvedSortOrder.value === 'desc' ? 'descending' : 'ascending';
};

const sortIcon = (column: TableColumn): string => {
  if (resolvedSortKey.value !== column.key) return '↕';
  return resolvedSortOrder.value === 'desc' ? '↓' : '↑';
};

const sortableColumns = computed(() => props.columns.filter((column) => column.sortable));
const skeletonRowCount = computed(() => Math.max(1, Math.floor(props.loadingRows)));
const colSpan = computed(() => props.columns.length + (props.selectable ? 1 : 0));
const wrapperStyle = computed(() =>
  props.maxHeight === undefined
    ? undefined
    : {
        maxHeight: typeof props.maxHeight === 'number' ? px(props.maxHeight) : props.maxHeight,
      },
);
</script>

<template>
  <div
    class="u-table"
    :class="[
      `u-table--${resolvedSize}`,
      {
        'is-striped': striped,
        'is-bordered': bordered,
        'is-sticky': stickyHeader || maxHeight !== undefined,
      },
    ]"
    :style="wrapperStyle"
    v-bind="loading ? { 'aria-busy': 'true' } : {}"
  >
    <span v-if="loading" class="u-table__status" role="status">{{ locale.common.loading }}</span>
    <div class="u-table__sortbar" role="group" :aria-label="locale.table.sort">
      <button
        v-for="column in sortableColumns"
        :key="column.key"
        type="button"
        class="u-table__sortbar-item"
        :class="{ 'is-active': resolvedSortKey === column.key }"
        :aria-pressed="resolvedSortKey === column.key"
        @click="toggleSort(column)"
      >
        {{ column.title }}
        <span aria-hidden="true">{{ sortIcon(column) }}</span>
      </button>
    </div>
    <table role="table">
      <caption v-if="caption" class="u-table__caption">
        {{
          caption
        }}
      </caption>
      <thead role="rowgroup">
        <tr role="row">
          <th v-if="selectable" class="u-table__select" scope="col" role="columnheader">
            <UCheckbox
              :model-value="allSelected"
              :indeterminate="someSelected && !allSelected"
              :disabled="loading || indexedRows.length === 0"
              :aria-label="locale.table.selectAll"
              @update:model-value="toggleAll"
            />
          </th>
          <th
            v-for="column in columns"
            :id="`u-table-col-${column.key}`"
            :key="column.key"
            scope="col"
            role="columnheader"
            :style="{ width: column.width }"
            :class="[
              `is-align-${column.align ?? 'left'}`,
              { 'is-ellipsis': column.ellipsis, 'is-sortable': column.sortable },
            ]"
            :aria-sort="ariaSort(column)"
          >
            <button
              v-if="column.sortable"
              type="button"
              class="u-table__sort"
              :class="`is-align-${column.align ?? 'left'}`"
              @click="toggleSort(column)"
            >
              {{ column.title }}
              <span class="u-table__sort-icon" aria-hidden="true">{{ sortIcon(column) }}</span>
            </button>
            <template v-else>{{ column.title }}</template>
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        <template v-if="loading">
          <tr
            v-for="rowIndex in skeletonRowCount"
            :key="`skeleton-${rowIndex}`"
            class="u-table__skeleton"
            role="row"
            aria-hidden="true"
          >
            <td v-if="selectable" class="u-table__select" role="cell">
              <span class="u-table__skeleton-bar u-table__skeleton-bar--select" />
            </td>
            <td v-for="(column, columnIndex) in columns" :key="column.key" role="cell">
              <span
                class="u-table__skeleton-bar"
                :style="{ width: `${60 + (columnIndex % 3) * 12}%` }"
              />
            </td>
          </tr>
        </template>
        <tr v-else-if="indexedRows.length === 0" class="u-table__empty" role="row">
          <td :colspan="colSpan" role="cell">
            <slot name="empty">{{ emptyText || locale.common.empty }}</slot>
          </td>
        </tr>
        <template v-else>
          <tr
            v-for="item in sortedRows"
            :key="item.key"
            role="row"
            :class="{ 'is-selected': selectable && isSelected(item), 'has-select': selectable }"
          >
            <td v-if="selectable" class="u-table__select" role="cell">
              <UCheckbox
                :model-value="isSelected(item)"
                :aria-label="`${locale.table.selectRow} ${item.index + 1}`"
                @update:model-value="(checked) => toggleRow(item, checked)"
              />
            </td>
            <td
              v-for="(column, columnIndex) in columns"
              :key="column.key"
              role="cell"
              :headers="`u-table-col-${column.key}`"
              :data-label="column.title"
              :class="[
                `is-align-${column.align ?? 'left'}`,
                {
                  'is-ellipsis': column.ellipsis,
                  'u-table__cell--title': columnIndex === 0,
                },
              ]"
            >
              <slot
                name="cell"
                :row="item.row"
                :column="column"
                :value="item.row[column.key]"
                :index="item.index"
              >
                {{ textOf(item.row[column.key]) }}
              </slot>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.u-table {
  position: relative;
  width: 100%;
  overflow-x: auto;
  border-radius: var(--uilo-radius-md);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  color: var(--uilo-color-text-primary);
}

.u-table.is-sticky {
  overflow: auto;
}

.u-table table {
  display: table;
  width: 100%;
  margin: 0;
  border-collapse: collapse;
  background: var(--uilo-color-bg-surface);
}

.u-table th,
.u-table td {
  padding: var(--uilo-space-3);
  text-align: left;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
}

.u-table th.is-align-center,
.u-table td.is-align-center {
  text-align: center;
}

.u-table th.is-align-right,
.u-table td.is-align-right {
  text-align: right;
}

.u-table th {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  font-weight: var(--uilo-font-weight-medium);
  white-space: nowrap;
}

.u-table.is-sticky thead th {
  position: sticky;
  top: 0;
  z-index: 1;
}

.u-table tbody tr + tr td {
  border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
}

.u-table.is-striped :where(tbody tr:nth-child(even) td) {
  background: var(--uilo-color-bg-subtle);
}

@media (hover: hover) and (pointer: fine) {
  .u-table tbody tr:hover :where(td) {
    background: var(--uilo-color-bg-subtle);
  }
}

.u-table tbody tr.is-selected :where(td) {
  background: var(--uilo-color-action-subtle);
}

.u-table.is-bordered {
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-table.is-bordered th,
.u-table.is-bordered td {
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-table--sm th,
.u-table--sm td {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}

.u-table td.is-ellipsis,
.u-table th.is-ellipsis {
  max-width: var(--uilo-size-220);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-table__caption {
  padding-bottom: var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  text-align: left;
}

.u-table__sortbar {
  display: none;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
  padding-bottom: var(--uilo-space-2);
}

.u-table__sortbar-item {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  min-height: max(var(--uilo-size-24), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font: inherit;
}

.u-table__sortbar-item.is-active {
  border-color: var(--uilo-color-action-subtle-fg);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
}

.u-table__sort {
  display: flex;
  width: 100%;
  align-items: center;
  gap: var(--uilo-space-1);
  padding: 0;
  color: inherit;
  font: inherit;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.u-table__sort.is-align-center {
  justify-content: center;
}

.u-table__sort.is-align-right {
  justify-content: flex-end;
}

.u-table__sort:hover,
.u-table__sort:focus-visible {
  color: var(--uilo-color-text-primary);
}

.u-table__sort-icon {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.u-table__select {
  width: var(--uilo-size-44);
  text-align: center;
}

.u-table__select :deep(.u-checkbox) {
  min-height: 0;
}

.u-table__status {
  position: absolute;
  width: var(--uilo-size-1);
  height: var(--uilo-size-1);
  overflow: hidden;
  clip-path: inset(50%);
}

.u-table__empty td {
  padding: var(--uilo-space-8);
  color: var(--uilo-color-text-muted);
  text-align: center;
}

.u-table__skeleton-bar {
  display: block;
  height: var(--uilo-size-12);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-sm);
  animation: u-table-pulse 1.4s ease-in-out infinite;
}

.u-table__skeleton-bar--select {
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  margin: 0 auto;
}

@keyframes u-table-pulse {
  0%,
  100% {
    opacity: 0.45;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-table__skeleton-bar {
    animation: none;
  }
}

@media (width <= 480px) {
  .u-table th,
  .u-table td {
    padding: var(--uilo-space-2);
  }
}

/*
 * 手机触屏：表格卡片化。参考 Ant Design Mobile / Vant 的列表方案，
 * 首列作为卡片标题，其余列降级为标签 + 值；选择列与标题同行。
 * 用行间 margin 而非卡片 margin-bottom，避免底部残留空白。
 */
@media (pointer: coarse) and (width < 640px) {
  .u-table {
    overflow-x: visible;
  }

  .u-table.is-bordered {
    border: 0;
  }

  .u-table.is-bordered td {
    border: 0;
  }

  .u-table__sortbar {
    display: flex;
    flex-wrap: nowrap;
    gap: var(--uilo-space-2);
    padding-bottom: var(--uilo-space-3);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
  }

  .u-table__sortbar::-webkit-scrollbar {
    display: none;
  }

  .u-table__sortbar-item {
    flex: none;
  }

  .u-table thead {
    position: absolute;
    width: var(--uilo-pixel-offset);
    height: var(--uilo-pixel-offset);
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .u-table tbody {
    display: block;
  }

  .u-table tbody tr {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0 var(--uilo-space-3);
    box-sizing: border-box;
    padding: var(--uilo-space-3) var(--uilo-space-4);
    border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
    border-radius: var(--uilo-radius-lg);
    background: var(--uilo-color-bg-surface);
  }

  .u-table tbody tr.has-select {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .u-table tbody tr + tr {
    margin-top: var(--uilo-space-3);
  }

  .u-table tbody tr td {
    display: flex;
    grid-column: 1 / -1;
    align-items: center;
    justify-content: space-between;
    gap: var(--uilo-space-3);
    min-width: 0;
    min-height: 0;
    padding: var(--uilo-space-1) 0;
    border: 0;
    background: transparent;
    overflow-wrap: anywhere;
    text-align: right;
  }

  .u-table tbody tr td:not(.u-table__select, .u-table__cell--title)::before {
    flex: none;
    color: var(--uilo-color-text-muted);
    font-size: var(--uilo-font-size-12);
    content: attr(data-label);
  }

  .u-table tbody tr td:not([data-label])::before {
    display: none;
  }

  .u-table td.u-table__cell--title {
    border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
    grid-row: 1;
    grid-column: 2;
    min-height: 0;
    padding: 0 0 var(--uilo-space-2);
    color: var(--uilo-color-text-primary);
    font-size: var(--uilo-font-size-14);
    font-weight: var(--uilo-font-weight-semibold);
    line-height: var(--uilo-line-height-snug);
    text-align: left;
  }

  .u-table tbody tr:where(:not(.has-select)) td.u-table__cell--title {
    grid-column: 1 / -1;
  }

  .u-table tr:where(.has-select) td.u-table__cell--title {
    min-height: var(--uilo-control-height-touch);
  }

  .u-table td.u-table__cell--title::before {
    content: none;
  }

  .u-table td.u-table__cell--title + td {
    border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  }

  .u-table td.u-table__select {
    grid-row: 1;
    grid-column: 1;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0 var(--uilo-space-2) 0 0;
    text-align: left;
  }

  .u-table td.u-table__select::before {
    content: none;
  }

  .u-table tbody tr.is-selected {
    background: var(--uilo-color-action-subtle);
  }

  .u-table tbody tr.is-selected :where(td) {
    background: transparent;
  }

  .u-table.is-striped :where(tbody tr:nth-child(even) td) {
    background: transparent;
  }

  .u-table tbody tr:hover :where(td) {
    background: transparent;
  }

  .u-table td.is-ellipsis {
    max-width: none;
    overflow: visible;
    white-space: normal;
    text-overflow: clip;
  }

  .u-table__empty td {
    justify-content: center;
    padding: var(--uilo-space-6) var(--uilo-space-3);
    text-align: center;
  }

  .u-table__skeleton td {
    min-height: 0;
  }
}

/* 无头预览与文档站用 html[data-uilo-touch] 模拟触屏，保持与真机一致 */
@media (width < 640px) {
  :where(:root[data-uilo-touch]) .u-table {
    overflow-x: visible;
  }

  :where(:root[data-uilo-touch]) .u-table.is-bordered {
    border: 0;
  }

  :where(:root[data-uilo-touch]) .u-table.is-bordered td {
    border: 0;
  }

  :where(:root[data-uilo-touch]) .u-table__sortbar {
    display: flex;
    flex-wrap: nowrap;
    gap: var(--uilo-space-2);
    padding-bottom: var(--uilo-space-3);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
  }

  :where(:root[data-uilo-touch]) .u-table__sortbar::-webkit-scrollbar {
    display: none;
  }

  :where(:root[data-uilo-touch]) .u-table__sortbar-item {
    flex: none;
  }

  :where(:root[data-uilo-touch]) .u-table thead {
    position: absolute;
    width: var(--uilo-pixel-offset);
    height: var(--uilo-pixel-offset);
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  :where(:root[data-uilo-touch]) .u-table tbody {
    display: block;
  }

  :where(:root[data-uilo-touch]) .u-table tbody tr {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0 var(--uilo-space-3);
    box-sizing: border-box;
    padding: var(--uilo-space-3) var(--uilo-space-4);
    border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
    border-radius: var(--uilo-radius-lg);
    background: var(--uilo-color-bg-surface);
  }

  :where(:root[data-uilo-touch]) .u-table tbody tr.has-select {
    grid-template-columns: auto minmax(0, 1fr);
  }

  :where(:root[data-uilo-touch]) .u-table tbody tr + tr {
    margin-top: var(--uilo-space-3);
  }

  :where(:root[data-uilo-touch]) .u-table tbody tr td {
    display: flex;
    grid-column: 1 / -1;
    align-items: center;
    justify-content: space-between;
    gap: var(--uilo-space-3);
    min-width: 0;
    min-height: 0;
    padding: var(--uilo-space-1) 0;
    border: 0;
    background: transparent;
    overflow-wrap: anywhere;
    text-align: right;
  }

  :where(:root[data-uilo-touch])
    .u-table
    tbody
    tr
    td:not(.u-table__select, .u-table__cell--title)::before {
    flex: none;
    color: var(--uilo-color-text-muted);
    font-size: var(--uilo-font-size-12);
    content: attr(data-label);
  }

  :where(:root[data-uilo-touch]) .u-table tbody tr td:not([data-label])::before {
    display: none;
  }

  :where(:root[data-uilo-touch]) .u-table td.u-table__cell--title {
    grid-row: 1;
    grid-column: 2;
    min-height: 0;
    padding: 0 0 var(--uilo-space-2);
    color: var(--uilo-color-text-primary);
    font-size: var(--uilo-font-size-14);
    font-weight: var(--uilo-font-weight-semibold);
    line-height: var(--uilo-line-height-snug);
    text-align: left;
  }

  :where(:root[data-uilo-touch])
    .u-table
    tbody
    tr:where(:not(.has-select))
    td.u-table__cell--title {
    grid-column: 1 / -1;
  }

  :where(:root[data-uilo-touch]) .u-table tr:where(.has-select) td.u-table__cell--title {
    min-height: var(--uilo-control-height-touch);
  }

  :where(:root[data-uilo-touch]) .u-table td.u-table__cell--title::before {
    content: none;
  }

  :where(:root[data-uilo-touch]) .u-table td.u-table__cell--title + td {
    border-top: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  }

  :where(:root[data-uilo-touch]) .u-table td.u-table__select {
    grid-row: 1;
    grid-column: 1;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0 var(--uilo-space-2) 0 0;
    text-align: left;
  }

  :where(:root[data-uilo-touch]) .u-table td.u-table__select::before {
    content: none;
  }

  :where(:root[data-uilo-touch]) .u-table tbody tr.is-selected {
    background: var(--uilo-color-action-subtle);
  }

  :where(:root[data-uilo-touch]) .u-table tbody tr.is-selected :where(td) {
    background: transparent;
  }

  :where(:root[data-uilo-touch]) .u-table.is-striped :where(tbody tr:nth-child(even) td) {
    background: transparent;
  }

  :where(:root[data-uilo-touch]) .u-table tbody tr:hover :where(td) {
    background: transparent;
  }

  :where(:root[data-uilo-touch]) .u-table td.is-ellipsis {
    max-width: none;
    overflow: visible;
    white-space: normal;
    text-overflow: clip;
  }

  :where(:root[data-uilo-touch]) .u-table__empty td {
    justify-content: center;
    padding: var(--uilo-space-6) var(--uilo-space-3);
    text-align: center;
  }

  :where(:root[data-uilo-touch]) .u-table__skeleton td {
    min-height: 0;
  }
}
</style>
