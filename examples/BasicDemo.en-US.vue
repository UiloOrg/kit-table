<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { px } from '@uilo/kit-unit';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: 'App', width: '40%' },
  { key: 'version', title: 'Version', width: px(120) },
  { key: 'status', title: 'Status', width: px(120) },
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
