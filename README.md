# UTable Table

English | [简体中文](https://github.com/UiloOrg/kit-table/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Lightweight data table with column widths, alignment, truncation, striping, loading and empty states.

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

## API

### Props

| Prop         | Type            | Default                             | Description                                 |
| ------------ | --------------- | ----------------------------------- | ------------------------------------------- |
| `columns`    | `TableColumn[]` | `—`                                 | Column definitions.                         |
| `rows`       | `TableRow[]`    | `—`                                 | Row data.                                   |
| `rowKey?`    | `string`        | `—`                                 | Row key field; falls back to the row index. |
| `size?`      | `'sm' \| 'md'`  | `'md'`                              | Control size.                               |
| `striped?`   | `boolean`       | `false`                             | Alternate row background.                   |
| `bordered?`  | `boolean`       | `false`                             | Show outer borders.                         |
| `loading?`   | `boolean`       | `false`                             | Whether data is loading.                    |
| `emptyText?` | `string`        | `Built-in "No data" (locale-aware)` | Text shown when there are no rows.          |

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

#### `TableRow`

Table row data.

```ts
Record<string, unknown>;
```
