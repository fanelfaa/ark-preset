<script setup lang="ts">
import { provide, toRef, type PropType } from "vue";
import {
  ListboxRootProvider as ArkListboxRootProvider,
  type ListboxRootProviderProps,
} from "@ark-ui/vue/listbox";
import type { ClassValue } from "tailwind-variants";
import { listboxVariants, type ListboxVariants } from "@ark-preset/core";
import { listboxOrientationKey } from "./listbox-context";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  value: {
    type: Object as PropType<ListboxRootProviderProps<any>["value"]>,
    required: true,
  },
  orientation: { type: String as PropType<ListboxVariants["orientation"]>, default: undefined },
});

provide(listboxOrientationKey, toRef(props, "orientation"));

const styles = listboxVariants();
</script>

<template>
  <ArkListboxRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ orientation, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkListboxRootProvider>
</template>
