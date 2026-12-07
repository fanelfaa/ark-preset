<script setup lang="ts">
import {
  ComboboxClearTrigger as ArkComboboxClearTrigger,
  type ComboboxClearTriggerProps,
} from "@ark-ui/vue/combobox";
import type { ClassValue } from "tailwind-variants";
import { comboboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ComboboxClearTriggerProps {}
defineProps<Props>();

const styles = comboboxVariants();
</script>

<template>
  <ArkComboboxClearTrigger
    v-bind="{ ...$attrs, class: styles.clearTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkComboboxClearTrigger>
</template>
