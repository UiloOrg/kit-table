<script setup lang="ts">
import { UTable } from '@uilo/kit-table';

const columns = [
  { key: 'name', title: '应用' },
  { key: 'size', title: '大小' },
];
const rows = [
  { name: 'Uilo', size: '12 MB' },
  { name: 'Docs', size: '8 MB' },
];
</script>

<template>
  <UTable :columns="columns" :rows="rows" />
</template>
