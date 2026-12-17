<script setup lang="ts">
import { computed, ref } from 'vue';

import {
  UTable,
  type TableColumn,
  type TableRow,
  type TableSortChange,
  type TableSortOrder,
} from '@uilo/kit-table';

const emptyColumns: TableColumn[] = [
  { key: 'name', title: '名称', sortable: true },
  { key: 'score', title: '分数', sortable: true, align: 'right' },
  { key: 'note', title: '备注' },
];

const emptyRows: TableRow[] = [
  { id: 1, name: '甲', score: null, note: null },
  { id: 2, name: '乙', score: undefined, note: '' },
  { id: 3, name: '丙', score: '', note: undefined },
  { id: 4, name: '丁', score: 2, note: '注释' },
  { id: 5, name: '戊', score: 10, note: '注释二' },
];

const plainColumns: TableColumn[] = [
  { key: 'name', title: '应用' },
  { key: 'status', title: '状态' },
];

const plainRows: TableRow[] = [
  { id: 1, name: '应用一', status: 'running' },
  { id: 2, name: '应用二', status: 'stopped' },
  { id: 3, name: '应用三', status: 'running' },
];

const emptySortLog = ref('');
const onEmptySort = (change: TableSortChange): void => {
  emptySortLog.value = `${change.key}:${change.order ?? 'null'}`;
};

const ctrlSortKey = ref('score');
const ctrlSortOrder = ref<TableSortOrder | null>(null);
const setCtrlSortName = (): void => {
  ctrlSortKey.value = 'name';
  ctrlSortOrder.value = 'asc';
};

const uncontrolledKeys = ref<(string | number)[]>([]);
const uncontrolledNames = ref<string[]>([]);
const onUncontrolledKeys = (keys: (string | number)[]): void => {
  uncontrolledKeys.value = keys;
};
const onUncontrolledSelection = (keys: (string | number)[], rows: TableRow[]): void => {
  uncontrolledNames.value = rows.map((row) => String(row.name));
};

const controlledKeys = ref<(string | number)[]>([2]);
const controlledNames = computed(() =>
  plainRows
    .filter((row) => controlledKeys.value.includes(row.id as number))
    .map((row) => String(row.name)),
);
</script>

<template>
  <div id="table-coverage" class="demo-stack">
    <section class="demo-section">
      <h2>空值与无控排序</h2>
      <div id="table-empty">
        <UTable
          :columns="emptyColumns"
          :rows="emptyRows"
          row-key="id"
          caption="空值与排序"
          @sort-change="onEmptySort"
        />
      </div>
      <p id="table-empty-log">{{ emptySortLog }}</p>
    </section>

    <section class="demo-section">
      <h2>受控排序</h2>
      <div id="table-sort-controlled">
        <UTable
          v-model:sort-key="ctrlSortKey"
          v-model:sort-order="ctrlSortOrder"
          :columns="emptyColumns"
          :rows="emptyRows"
          row-key="id"
          caption="受控排序"
        />
      </div>
      <p id="table-ctrl-sort-log">{{ ctrlSortKey }}|{{ ctrlSortOrder ?? 'null' }}</p>
      <div class="demo-actions">
        <button id="table-ctrl-sort-name" type="button" @click="setCtrlSortName">
          外部名称升序
        </button>
        <button id="table-ctrl-sort-desc" type="button" @click="ctrlSortOrder = 'desc'">
          外部降序
        </button>
      </div>
    </section>

    <section class="demo-section">
      <h2>无控选择</h2>
      <div id="table-select-uncontrolled">
        <UTable
          :columns="plainColumns"
          :rows="plainRows"
          row-key="id"
          selectable
          :default-selected-keys="[1]"
          @update:selected-keys="onUncontrolledKeys"
          @selection-change="onUncontrolledSelection"
        />
      </div>
      <p id="table-uncontrolled-log">
        {{ uncontrolledKeys.join(',') }}|{{ uncontrolledNames.join(',') }}
      </p>
    </section>

    <section class="demo-section">
      <h2>受控选择</h2>
      <div id="table-select-controlled">
        <UTable
          v-model:selected-keys="controlledKeys"
          :columns="plainColumns"
          :rows="plainRows"
          row-key="id"
          selectable
        />
      </div>
      <p id="table-controlled-log">
        {{ controlledKeys.join(',') }}|{{ controlledNames.join(',') }}
      </p>
      <div class="demo-actions">
        <button id="table-set-controlled-keys" type="button" @click="controlledKeys = [1, 3]">
          外部选择一三
        </button>
        <button id="table-clear-controlled-keys" type="button" @click="controlledKeys = []">
          清空受控选择
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo-stack {
  display: grid;
  gap: var(--uilo-space-4);
  min-width: 0;
}

.demo-section {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-section h2 {
  margin: 0;
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
