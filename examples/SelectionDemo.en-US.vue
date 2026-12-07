<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { px } from '@uilo/kit-unit';
import { computed, ref } from 'vue';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: 'App', width: '40%' },
  { key: 'version', title: 'Version', width: px(110) },
  { key: 'status', title: 'Status', width: px(110) },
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
