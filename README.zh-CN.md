# UTable 数据表格

[English](https://github.com/UiloOrg/kit-table/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

轻量数据表格，支持列宽、对齐、省略、排序、行选择、固定表头、加载骨架、空状态与自定义单元格。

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

### 基础用法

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

### 排序

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { computed, ref } from 'vue';

import { UTable, type TableColumn, type TableRow, type TableSortChange } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: '应用', width: '34%', sortable: true },
  { key: 'downloads', title: '下载量', width: '120px', align: 'right', sortable: true },
  { key: 'updatedAt', title: '最近更新', width: '150px', sortable: true },
  { key: 'status', title: '状态', width: '110px' },
];

const rows: TableRow[] = [
  { id: 1, name: 'Uilo Hub', downloads: 12800, updatedAt: '2026-11-24', status: 'running' },
  { id: 2, name: 'Uilo Launcher', downloads: 9600, updatedAt: '2026-11-22', status: 'stopped' },
  { id: 3, name: 'Uilo Admin', downloads: 23500, updatedAt: '2026-11-26', status: 'running' },
  { id: 4, name: 'Uilo Studio', downloads: 4800, updatedAt: '2026-11-18', status: 'running' },
];

const sort = ref<TableSortChange>({ key: 'downloads', order: 'desc' });

const summary = computed(() => {
  if (!sort.value.key) return '未排序';
  const column = columns.find((item) => item.key === sort.value.key);
  return `${column?.title ?? sort.value.key} · ${sort.value.order === 'desc' ? '降序' : '升序'}`;
});

const statusOf = (value: unknown) => (value === 'running' ? 'success' : 'neutral');
const labelOf = (value: unknown) => (value === 'running' ? '运行中' : '已停止');
</script>

<template>
  <div class="demo-stack">
    <UTable
      :columns="columns"
      :rows="rows"
      row-key="id"
      caption="应用下载排行"
      default-sort-key="downloads"
      default-sort-order="desc"
      @sort-change="sort = $event"
    >
      <template #cell="{ column, value }">
        <UBadge v-if="column.key === 'status'" :variant="statusOf(value)" :label="labelOf(value)" />
        <template v-else>{{ value }}</template>
      </template>
    </UTable>
    <p class="demo-hint">当前排序：{{ summary }}</p>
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

### 行选择

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { computed, ref } from 'vue';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: '应用', width: '40%' },
  { key: 'version', title: '版本', width: '110px' },
  { key: 'status', title: '状态', width: '110px' },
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
const labelOf = (value: unknown) => (value === 'running' ? '运行中' : '已停止');
</script>

<template>
  <div class="demo-stack">
    <UTable
      v-model:selected-keys="selected"
      :columns="columns"
      :rows="rows"
      row-key="id"
      selectable
      caption="选择应用后执行批量操作"
    >
      <template #cell="{ column, value }">
        <UBadge v-if="column.key === 'status'" :variant="statusOf(value)" :label="labelOf(value)" />
        <template v-else>{{ value }}</template>
      </template>
    </UTable>
    <p class="demo-hint">
      已选择 {{ selected.length }} 项<template v-if="selectedNames.length">
        ：{{ selectedNames.join('、') }}</template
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

### 固定表头

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: '应用', width: '32%' },
  { key: 'version', title: '版本', width: '100px' },
  { key: 'downloads', title: '下载量', width: '100px', align: 'right' },
  { key: 'updatedAt', title: '最近更新', width: '140px' },
  { key: 'status', title: '状态', width: '100px' },
];

const rows: TableRow[] = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  name: `Uilo 应用 ${index + 1}`,
  version: `0.${index + 1}.0`,
  downloads: 3200 + index * 860,
  updatedAt: `2026-11-${String(index + 1).padStart(2, '0')}`,
  status: index % 3 === 0 ? 'stopped' : 'running',
}));

const statusOf = (value: unknown) => (value === 'running' ? 'success' : 'neutral');
const labelOf = (value: unknown) => (value === 'running' ? '运行中' : '已停止');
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
      caption="固定表头，滚动查看下方数据"
    >
      <template #cell="{ column, value }">
        <UBadge v-if="column.key === 'status'" :variant="statusOf(value)" :label="labelOf(value)" />
        <template v-else>{{ value }}</template>
      </template>
    </UTable>
    <p class="demo-hint">滚动表格内容时表头保持可见。</p>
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

### 加载与空态

```vue
<script setup lang="ts">
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: '应用', width: '40%' },
  { key: 'version', title: '版本', width: '110px' },
  { key: 'updatedAt', title: '最近更新', width: '150px' },
];

const rows: TableRow[] = [
  { id: 1, name: 'Uilo Hub', version: '0.1.0', updatedAt: '2026-11-24' },
  { id: 2, name: 'Uilo Launcher', version: '0.1.0', updatedAt: '2026-11-22' },
];
</script>

<template>
  <div class="demo-stack">
    <section class="demo-section">
      <h3 class="demo-title">加载中</h3>
      <UTable :columns="columns" :rows="rows" row-key="id" loading :loading-rows="3" />
    </section>
    <section class="demo-section">
      <h3 class="demo-title">空数据</h3>
      <UTable :columns="columns" :rows="[]">
        <template #empty>
          <span class="demo-empty">
            <strong>还没有应用</strong>
            <span>创建应用后会显示在这里</span>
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

### 属性

| 属性                   | 类型                     | 默认值                        | 说明                           |
| ---------------------- | ------------------------ | ----------------------------- | ------------------------------ |
| `columns`              | `TableColumn[]`          | `—`                           | 列定义。                       |
| `rows`                 | `TableRow[]`             | `—`                           | 行数据。                       |
| `rowKey?`              | `string`                 | `—`                           | 行唯一字段，未设置时使用索引。 |
| `size?`                | `'sm' \| 'md'`           | `'md'`                        | 尺寸。                         |
| `striped?`             | `boolean`                | `false`                       | 斑马纹。                       |
| `bordered?`            | `boolean`                | `false`                       | 显示外边框。                   |
| `loading?`             | `boolean`                | `false`                       | 加载中。                       |
| `emptyText?`           | `string`                 | `内置“暂无数据”（随 locale）` | 空数据文案。                   |
| `caption?`             | `string`                 | `—`                           | 表格说明。                     |
| `selectable?`          | `boolean`                | `false`                       | 显示选择列。                   |
| `selectedKeys?`        | `(string \| number)[]`   | `—`                           | 已选行 key。                   |
| `defaultSelectedKeys?` | `(string \| number)[]`   | `—`                           | 默认已选行 key。               |
| `sortKey?`             | `string`                 | `—`                           | 排序字段；传入时受控。         |
| `sortOrder?`           | `TableSortOrder \| null` | `—`                           | 排序方向；传入时受控。         |
| `defaultSortKey?`      | `string`                 | `—`                           | 默认排序字段。                 |
| `defaultSortOrder?`    | `TableSortOrder`         | `'asc'`                       | 默认排序方向。                 |
| `stickyHeader?`        | `boolean`                | `false`                       | 固定表头。                     |
| `maxHeight?`           | `string \| number`       | `—`                           | 最大高度，超出后纵向滚动。     |
| `loadingRows?`         | `number`                 | `3`                           | 加载骨架行数。                 |

### 事件

| 事件                  | 参数                                             | 说明              |
| --------------------- | ------------------------------------------------ | ----------------- |
| `update:selectedKeys` | `[keys: (string \| number)[]]`                   | 已选行 key 变化。 |
| `selection-change`    | `[keys: (string \| number)[], rows: TableRow[]]` | 已选行变化。      |
| `update:sortKey`      | `[key: string]`                                  | 排序字段变化。    |
| `update:sortOrder`    | `[order: TableSortOrder \| null]`                | 排序方向变化。    |
| `sort-change`         | `[change: TableSortChange]`                      | 排序变化。        |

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
| `sortable?` | `boolean`                       | `false`  | 是否可排序。          |

#### `TableRow`

表格行数据。

```ts
Record<string, unknown>;
```

#### `TableSortOrder`

排序方向。

```ts
'asc' | 'desc';
```

#### `TableSortChange`

排序变化。

| 字段    | 类型                     | 默认值 | 说明                             |
| ------- | ------------------------ | ------ | -------------------------------- |
| `key`   | `string`                 | `—`    | 排序字段；空字符串表示取消排序。 |
| `order` | `TableSortOrder \| null` | `—`    | 排序方向；`null` 表示取消排序。  |
