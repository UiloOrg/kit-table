<script setup lang="ts">
import { UTable } from '@uilo/kit-table';

const columns = [
  { key: 'name', title: 'App' },
  { key: 'size', title: 'Size' },
];
const rows = [
  { name: 'Uilo', size: '12 MB' },
  { name: 'Docs', size: '8 MB' },
];
</script>

<template>
  <UTable :columns="columns" :rows="rows" />
</template>
