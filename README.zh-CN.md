# UTable 数据表格

[English](https://github.com/UiloOrg/kit-table/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

轻量数据表格，支持列宽、对齐、省略、斑马纹、加载与空状态。

- 分类：数据展示
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-table](https://github.com/UiloOrg/kit-table)
- 文档：[uilo.dev/zh-CN/components/table](https://uilo.dev/zh-CN/components/table)

## 安装

```bash
pnpm add @uilo/kit-table
```

## 使用

```ts
import { UTable } from '@uilo/kit-table';
```

## 示例

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: '应用', width: '40%' },
  { key: 'version', title: '版本', width: '120px' },
  { key: 'status', title: '状态', width: '120px' },
  { key: 'updatedAt', title: '更新时间', align: 'right', ellipsis: true },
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
const labelOf = (value: unknown) => (value === 'running' ? '运行中' : '已停止');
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

### 属性

| 属性         | 类型            | 默认值                        | 说明                           |
| ------------ | --------------- | ----------------------------- | ------------------------------ |
| `columns`    | `TableColumn[]` | `—`                           | 列定义。                       |
| `rows`       | `TableRow[]`    | `—`                           | 行数据。                       |
| `rowKey?`    | `string`        | `—`                           | 行唯一字段，未设置时使用索引。 |
| `size?`      | `'sm' \| 'md'`  | `'md'`                        | 尺寸。                         |
| `striped?`   | `boolean`       | `false`                       | 斑马纹。                       |
| `bordered?`  | `boolean`       | `false`                       | 显示外边框。                   |
| `loading?`   | `boolean`       | `false`                       | 加载中。                       |
| `emptyText?` | `string`        | `内置“暂无数据”（随 locale）` | 空数据文案。                   |

### 插槽

| 插槽    | 参数                                                                            | 说明                                       |
| ------- | ------------------------------------------------------------------------------- | ------------------------------------------ |
| `cell`  | `row: TableRow`<br>`column: TableColumn`<br>`value: unknown`<br>`index: number` | 自定义单元格，scope 提供行、列、值与索引。 |
| `empty` | —                                                                               | 自定义空状态。                             |

### 类型定义

#### `TableColumn`

表格列定义。

| 字段        | 类型                            | 默认值   | 说明                  |
| ----------- | ------------------------------- | -------- | --------------------- |
| `key`       | `string`                        | `—`      | 字段名。              |
| `title`     | `string`                        | `—`      | 列标题。              |
| `width?`    | `string`                        | `—`      | 列宽，任意 CSS 长度。 |
| `align?`    | `'left' \| 'center' \| 'right'` | `'left'` | 对齐方式。            |
| `ellipsis?` | `boolean`                       | `false`  | 单行省略。            |

#### `TableRow`

表格行数据。

```ts
Record<string, unknown>;
```
