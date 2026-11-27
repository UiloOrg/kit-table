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
}

/** 表格行数据。
 * @en Table row data. */
export type TableRow = Record<string, unknown>;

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
import { useComponentSize, useUiloLocale } from '@uilo/kit-config';

const props = withDefaults(defineProps<Props>(), {
  rowKey: '',
  striped: false,
  bordered: false,
  loading: false,
  emptyText: '',
});
const size = useComponentSize(props, ['sm', 'md']);
const { locale } = useUiloLocale();
defineSlots<Slots>();

const keyOf = (row: TableRow, index: number, rowKey?: string): string | number =>
  rowKey && row[rowKey] !== null && row[rowKey] !== undefined ? String(row[rowKey]) : index;

const textOf = (value: unknown): string =>
  value === null || value === undefined || value === '' ? '—' : String(value);
</script>

<template>
  <div
    class="u-table"
    :class="[`u-table--${size}`, { 'is-striped': striped, 'is-bordered': bordered }]"
    v-bind="loading ? { 'aria-busy': 'true' } : {}"
  >
    <table>
      <thead>
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            :style="{ width: column.width, textAlign: column.align }"
            :class="{ 'is-ellipsis': column.ellipsis }"
          >
            {{ column.title }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading" class="u-table__loading">
          <td :colspan="columns.length">
            <span class="u-table__spinner" role="status" />
          </td>
        </tr>
        <tr v-else-if="rows.length === 0" class="u-table__empty">
          <td :colspan="columns.length">
            <slot name="empty">{{ emptyText || locale.common.empty }}</slot>
          </td>
        </tr>
        <template v-else>
          <tr v-for="(row, index) in rows" :key="keyOf(row, index, rowKey)">
            <td
              v-for="column in columns"
              :key="column.key"
              :style="{ textAlign: column.align }"
              :class="{ 'is-ellipsis': column.ellipsis }"
            >
              <slot name="cell" :row="row" :column="column" :value="row[column.key]" :index="index">
                {{ textOf(row[column.key]) }}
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
  width: 100%;
  overflow-x: auto;
  border-radius: var(--uilo-radius-md);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  color: var(--uilo-color-text-primary);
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
}

.u-table th {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  font-weight: var(--uilo-font-weight-medium);
  white-space: nowrap;
}

.u-table tbody tr + tr td {
  border-top: 1px solid var(--uilo-color-border-subtle);
}

.u-table.is-striped :where(tbody tr:nth-child(even) td) {
  background: var(--uilo-color-bg-subtle);
}

.u-table.is-bordered {
  border: 1px solid var(--uilo-color-border-default);
}

.u-table.is-bordered th,
.u-table.is-bordered td {
  border: 1px solid var(--uilo-color-border-default);
}

.u-table--sm th,
.u-table--sm td {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  font-size: var(--uilo-font-size-12);
}

.u-table td.is-ellipsis,
.u-table th.is-ellipsis {
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-table__empty td {
  padding: var(--uilo-space-8);
  color: var(--uilo-color-text-muted);
  text-align: center;
}

.u-table__loading td {
  padding: var(--uilo-space-8);
  text-align: center;
}

.u-table__spinner {
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2px solid var(--uilo-color-border-default);
  border-top-color: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  animation: u-table-spin 0.8s linear infinite;
}

@keyframes u-table-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-table__spinner {
    animation-duration: 2.4s;
  }
}

@media (width <= 480px) {
  .u-table th,
  .u-table td {
    padding: var(--uilo-space-2);
  }
}
</style>
