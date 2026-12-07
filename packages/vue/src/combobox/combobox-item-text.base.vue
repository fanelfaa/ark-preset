<script setup lang="ts">
import {
  ComboboxItemText as ArkComboboxItemText,
  type ComboboxItemTextProps,
} from "@ark-ui/vue/combobox";
import type { ClassValue } from "tailwind-variants";
import { comboboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ComboboxItemTextProps {}
defineProps<Props>();

const styles = comboboxVariants();
</script>

<template>
  <ArkComboboxItemText
    v-bind="{ ...$attrs, class: styles.itemText({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkComboboxItemText>
</template>
