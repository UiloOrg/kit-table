<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { px } from '@uilo/kit-unit';
import { computed, ref } from 'vue';

import { UTable, type TableColumn, type TableRow, type TableSortChange } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: '应用', width: '34%', sortable: true },
  { key: 'downloads', title: '下载量', width: px(120), align: 'right', sortable: true },
  { key: 'updatedAt', title: '最近更新', width: px(150), sortable: true },
  { key: 'status', title: '状态', width: px(110) },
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
