import type {
  Props as UTableProps,
  Emits as UTableEmits,
  Slots as UTableSlots,
} from './UTable.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTable?: UiloComponentDefault<UTableProps, UTableEmits, UTableSlots>;
  }
}
