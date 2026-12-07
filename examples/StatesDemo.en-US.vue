<script setup lang="ts">
import { px } from '@uilo/kit-unit';

import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: 'App', width: '40%' },
  { key: 'version', title: 'Version', width: px(110) },
  { key: 'updatedAt', title: 'Updated', width: px(150) },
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
