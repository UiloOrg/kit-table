<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { px } from '@uilo/kit-unit';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: '应用', width: '32%' },
  { key: 'version', title: '版本', width: px(100) },
  { key: 'downloads', title: '下载量', width: px(100), align: 'right' },
  { key: 'updatedAt', title: '最近更新', width: px(140) },
  { key: 'status', title: '状态', width: px(100) },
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
