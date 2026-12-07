<script setup lang="ts">
import type { PropType } from "vue";
import {
  CheckboxRootProvider as ArkCheckboxRootProvider,
  type CheckboxRootProviderProps,
} from "@ark-ui/vue/checkbox";
import type { ClassValue } from "tailwind-variants";
import { checkboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: Object as PropType<CheckboxRootProviderProps["value"]>, required: true },
});

const styles = checkboxVariants();
</script>

<template>
  <ArkCheckboxRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCheckboxRootProvider>
</template>
