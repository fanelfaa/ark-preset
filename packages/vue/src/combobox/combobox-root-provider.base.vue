<script setup lang="ts">
import type { PropType } from "vue";
import {
  ComboboxRootProvider as ArkComboboxRootProvider,
  type ComboboxRootProviderProps,
} from "@ark-ui/vue/combobox";
import type { ClassValue } from "tailwind-variants";
import { comboboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: {
    type: Object as PropType<ComboboxRootProviderProps<any>["value"]>,
    required: true,
  },
});

const styles = comboboxVariants();
</script>

<template>
  <ArkComboboxRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkComboboxRootProvider>
</template>
