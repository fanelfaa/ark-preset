<script setup lang="ts">
import type { PropType } from "vue";
import { ComboboxRoot as ArkComboboxRoot, type ComboboxRootProps } from "@ark-ui/vue/combobox";
import type { ClassValue } from "tailwind-variants";
import { comboboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  error: { type: Boolean, default: false },
  collection: {
    type: Object as PropType<ComboboxRootProps<any>["collection"]>,
    required: true,
  },
});

const styles = comboboxVariants();
</script>

<template>
  <ArkComboboxRoot
    :collection="collection"
    :data-error="error ? '' : undefined"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkComboboxRoot>
</template>
