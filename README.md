# UTable Table

English | [简体中文](https://github.com/UiloOrg/kit-table/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Lightweight data table with column widths, alignment, truncation, sorting, row selection, sticky header, loading skeletons, empty states and custom cells.

- Category：Data Display
- Since：0.1.0
- Repository：[UiloOrg/kit-table](https://github.com/UiloOrg/kit-table)
- Documentation：[uilo.dev/components/table](https://uilo.dev/components/table)

## Install

```bash
pnpm add @uilo/kit-table
```

## Usage

```ts
import { UTable } from '@uilo/kit-table';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: 'App', width: '40%' },
  { key: 'version', title: 'Version', width: '120px' },
  { key: 'status', title: 'Status', width: '120px' },
  { key: 'updatedAt', title: 'Updated', align: 'right', ellipsis: true },
];

const rows: TableRow[] = [
  { id: 1, name: 'Uilo Hub', version: '0.1.0', status: 'running', updatedAt: '2026-11-07 08:00' },
  {
    id: 2,
    name: 'Uilo Launcher',
    version: '0.1.0',
    status: 'stopped',
    updatedAt: '2026-11-06 21:30',
  },
  { id: 3, name: 'Uilo Admin', version: '0.1.0', status: 'running', updatedAt: '2026-11-05 10:12' },
];

const statusOf = (value: unknown) => (value === 'running' ? 'success' : 'neutral');
const labelOf = (value: unknown) => (value === 'running' ? 'Running' : 'Stopped');
</script>

<template>
  <UTable :columns="columns" :rows="rows" row-key="id" striped bordered>
    <template #cell="{ column, value }">
      <UBadge v-if="column.key === 'status'" :variant="statusOf(value)" :label="labelOf(value)" />
      <template v-else>{{ value }}</template>
    </template>
  </UTable>
</template>
```

### Sorting

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { computed, ref } from 'vue';

import { UTable, type TableColumn, type TableRow, type TableSortChange } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: 'App', width: '34%', sortable: true },
  { key: 'downloads', title: 'Downloads', width: '120px', align: 'right', sortable: true },
  { key: 'updatedAt', title: 'Updated', width: '150px', sortable: true },
  { key: 'status', title: 'Status', width: '110px' },
];

const rows: TableRow[] = [
  { id: 1, name: 'Uilo Hub', downloads: 12800, updatedAt: '2026-11-24', status: 'running' },
  { id: 2, name: 'Uilo Launcher', downloads: 9600, updatedAt: '2026-11-22', status: 'stopped' },
  { id: 3, name: 'Uilo Admin', downloads: 23500, updatedAt: '2026-11-26', status: 'running' },
  { id: 4, name: 'Uilo Studio', downloads: 4800, updatedAt: '2026-11-18', status: 'running' },
];

const sort = ref<TableSortChange>({ key: 'downloads', order: 'desc' });

const summary = computed(() => {
  if (!sort.value.key) return 'Unsorted';
  const column = columns.find((item) => item.key === sort.value.key);
  return `${column?.title ?? sort.value.key} · ${sort.value.order === 'desc' ? 'Descending' : 'Ascending'}`;
});

const statusOf = (value: unknown) => (value === 'running' ? 'success' : 'neutral');
const labelOf = (value: unknown) => (value === 'running' ? 'Running' : 'Stopped');
</script>

<template>
  <div class="demo-stack">
    <UTable
      :columns="columns"
      :rows="rows"
      row-key="id"
      caption="App download ranking"
      default-sort-key="downloads"
      default-sort-order="desc"
      @sort-change="sort = $event"
    >
      <template #cell="{ column, value }">
        <UBadge v-if="column.key === 'status'" :variant="statusOf(value)" :label="labelOf(value)" />
        <template v-else>{{ value }}</template>
      </template>
    </UTable>
    <p class="demo-hint">Sorted by: {{ summary }}</p>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Row selection

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { computed, ref } from 'vue';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: 'App', width: '40%' },
  { key: 'version', title: 'Version', width: '110px' },
  { key: 'status', title: 'Status', width: '110px' },
];

const rows: TableRow[] = [
  { id: 1, name: 'Uilo Hub', version: '0.1.0', status: 'running' },
  { id: 2, name: 'Uilo Launcher', version: '0.1.0', status: 'stopped' },
  { id: 3, name: 'Uilo Admin', version: '0.1.0', status: 'running' },
  { id: 4, name: 'Uilo Studio', version: '0.1.0', status: 'running' },
];

const selected = ref<(string | number)[]>([1, 3]);
const selectedNames = computed(() =>
  rows.filter((row) => selected.value.includes(row.id as number)).map((row) => String(row.name)),
);

const statusOf = (value: unknown) => (value === 'running' ? 'success' : 'neutral');
const labelOf = (value: unknown) => (value === 'running' ? 'Running' : 'Stopped');
</script>

<template>
  <div class="demo-stack">
    <UTable
      v-model:selected-keys="selected"
      :columns="columns"
      :rows="rows"
      row-key="id"
      selectable
      caption="Select apps for bulk actions"
    >
      <template #cell="{ column, value }">
        <UBadge v-if="column.key === 'status'" :variant="statusOf(value)" :label="labelOf(value)" />
        <template v-else>{{ value }}</template>
      </template>
    </UTable>
    <p class="demo-hint">
      {{ selected.length }} selected<template v-if="selectedNames.length">
        : {{ selectedNames.join(', ') }}</template
      >
    </p>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Sticky header

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: 'App', width: '32%' },
  { key: 'version', title: 'Version', width: '100px' },
  { key: 'downloads', title: 'Downloads', width: '100px', align: 'right' },
  { key: 'updatedAt', title: 'Updated', width: '140px' },
  { key: 'status', title: 'Status', width: '100px' },
];

const rows: TableRow[] = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  name: `Uilo App ${index + 1}`,
  version: `0.${index + 1}.0`,
  downloads: 3200 + index * 860,
  updatedAt: `2026-11-${String(index + 1).padStart(2, '0')}`,
  status: index % 3 === 0 ? 'stopped' : 'running',
}));

const statusOf = (value: unknown) => (value === 'running' ? 'success' : 'neutral');
const labelOf = (value: unknown) => (value === 'running' ? 'Running' : 'Stopped');
</script>

<template>
  <div class="demo-stack">
    <UTable
      :columns="columns"
      :rows="rows"
      row-key="id"
      sticky-header
      :max-height="220"
      striped
      caption="Sticky header while scrolling"
    >
      <template #cell="{ column, value }">
        <UBadge v-if="column.key === 'status'" :variant="statusOf(value)" :label="labelOf(value)" />
        <template v-else>{{ value }}</template>
      </template>
    </UTable>
    <p class="demo-hint">The header stays visible while scrolling the rows.</p>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
```

### Loading and empty states

```vue
<script setup lang="ts">
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: 'App', width: '40%' },
  { key: 'version', title: 'Version', width: '110px' },
  { key: 'updatedAt', title: 'Updated', width: '150px' },
];

const rows: TableRow[] = [
  { id: 1, name: 'Uilo Hub', version: '0.1.0', updatedAt: '2026-11-24' },
  { id: 2, name: 'Uilo Launcher', version: '0.1.0', updatedAt: '2026-11-22' },
];
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">Loading</h3>
      <UTable :columns="columns" :rows="rows" row-key="id" loading :loading-rows="3" />
    </section>
    <section class="demo-section">
      <h3 class="demo-title">Empty</h3>
      <UTable :columns="columns" :rows="[]">
        <template #empty>
          <span class="demo-empty">
            <strong>No apps yet</strong>
            <span>Apps will appear here once created</span>
          </span>
        </template>
      </UTable>
    </section>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-4);
}

.demo-section {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty {
  display: grid;
  justify-items: center;
  gap: var(--uilo-space-1);
}

.demo-empty strong {
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-empty span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### Props

| Prop                   | Type                     | Default                             | Description                                 |
| ---------------------- | ------------------------ | ----------------------------------- | ------------------------------------------- |
| `columns`              | `TableColumn[]`          | `—`                                 | Column definitions.                         |
| `rows`                 | `TableRow[]`             | `—`                                 | Row data.                                   |
| `rowKey?`              | `string`                 | `—`                                 | Row key field; falls back to the row index. |
| `size?`                | `'sm' \| 'md'`           | `'md'`                              | Control size.                               |
| `striped?`             | `boolean`                | `false`                             | Alternate row background.                   |
| `bordered?`            | `boolean`                | `false`                             | Show outer borders.                         |
| `loading?`             | `boolean`                | `false`                             | Whether data is loading.                    |
| `emptyText?`           | `string`                 | `Built-in "No data" (locale-aware)` | Text shown when there are no rows.          |
| `caption?`             | `string`                 | `—`                                 | Table caption.                              |
| `selectable?`          | `boolean`                | `false`                             | Show a selection column.                    |
| `selectedKeys?`        | `(string \| number)[]`   | `—`                                 | Selected row keys; controlled.              |
| `defaultSelectedKeys?` | `(string \| number)[]`   | `—`                                 | Default selected row keys; uncontrolled.    |
| `sortKey?`             | `string`                 | `—`                                 | Sort key; controlled when provided.         |
| `sortOrder?`           | `TableSortOrder \| null` | `—`                                 | Sort order; controlled when provided.       |
| `defaultSortKey?`      | `string`                 | `—`                                 | Default sort key.                           |
| `defaultSortOrder?`    | `TableSortOrder`         | `'asc'`                             | Default sort order.                         |
| `stickyHeader?`        | `boolean`                | `false`                             | Keep the header visible while scrolling.    |
| `maxHeight?`           | `string \| number`       | `—`                                 | Maximum height before vertical scrolling.   |
| `loadingRows?`         | `number`                 | `3`                                 | Number of skeleton rows while loading.      |

### Events

| Event                 | Payload                                          | Description                |
| --------------------- | ------------------------------------------------ | -------------------------- |
| `update:selectedKeys` | `[keys: (string \| number)[]]`                   | Selected row keys changed. |
| `selection-change`    | `[keys: (string \| number)[], rows: TableRow[]]` | Selected rows changed.     |
| `update:sortKey`      | `[key: string]`                                  | Sort key changed.          |
| `update:sortOrder`    | `[order: TableSortOrder \| null]`                | Sort order changed.        |
| `sort-change`         | `[change: TableSortChange]`                      | Sort changed.              |

### Slots

| Slot    | Payload                                                                         | Description                                          |
| ------- | ------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `cell`  | `row: TableRow`<br>`column: TableColumn`<br>`value: unknown`<br>`index: number` | Custom cell with row, column, value and index scope. |
| `empty` | —                                                                               | Custom empty state.                                  |

### Type definitions

#### `TableColumn`

Table column definition.

| Field       | Type                            | Default  | Description                        |
| ----------- | ------------------------------- | -------- | ---------------------------------- |
| `key`       | `string`                        | `—`      | Field key.                         |
| `title`     | `string`                        | `—`      | Column title.                      |
| `width?`    | `string`                        | `—`      | Column width as a CSS length.      |
| `align?`    | `'left' \| 'center' \| 'right'` | `'left'` | Text alignment.                    |
| `ellipsis?` | `boolean`                       | `false`  | Truncate content with an ellipsis. |
| `sortable?` | `boolean`                       | `false`  | Whether the column is sortable.    |

#### `TableRow`

Table row data.

```ts
Record<string, unknown>;
```

#### `TableSortOrder`

Sort direction.

```ts
'asc' | 'desc';
```

#### `TableSortChange`

Sort change payload.

| Field   | Type                     | Default | Description                               |
| ------- | ------------------------ | ------- | ----------------------------------------- |
| `key`   | `string`                 | `—`     | Sort key; an empty string clears sorting. |
| `order` | `TableSortOrder \| null` | `—`     | Sort order; `null` clears sorting.        |
