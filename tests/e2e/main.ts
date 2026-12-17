import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import SelectionDemo from '../../examples/SelectionDemo.vue';
import SortDemo from '../../examples/SortDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';
import StickyDemo from '../../examples/StickyDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['sort', SortDemo],
  ['selection', SelectionDemo],
  ['sticky', StickyDemo],
  ['states', StatesDemo],
  ['coverage', CoverageDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}
