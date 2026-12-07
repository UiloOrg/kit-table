<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { px } from '@uilo/kit-unit';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: 'App', width: '32%' },
  { key: 'version', title: 'Version', width: px(100) },
  { key: 'downloads', title: 'Downloads', width: px(100), align: 'right' },
  { key: 'updatedAt', title: 'Updated', width: px(140) },
  { key: 'status', title: 'Status', width: px(100) },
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
