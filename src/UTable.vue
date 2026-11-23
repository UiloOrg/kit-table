<script setup lang="ts">
import { useComponentSize, useUiloLocale } from '@uilo/kit-config';

import type { Props, Slots, TableRow } from './table.types';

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
