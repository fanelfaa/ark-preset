<script setup lang="ts">
import {
  ComboboxItemIndicator as ArkComboboxItemIndicator,
  type ComboboxItemIndicatorProps,
} from "@ark-ui/vue/combobox";
import type { ClassValue } from "tailwind-variants";
import { comboboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ComboboxItemIndicatorProps {}
defineProps<Props>();

const styles = comboboxVariants();
</script>

<template>
  <ArkComboboxItemIndicator
    v-bind="{ ...$attrs, class: styles.itemIndicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkComboboxItemIndicator>
</template>
