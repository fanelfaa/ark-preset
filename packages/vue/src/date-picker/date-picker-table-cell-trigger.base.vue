<script setup lang="ts">
import {
  DatePickerTableCellTrigger as ArkDatePickerTableCellTrigger,
  type DatePickerTableCellTriggerProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerTableCellTriggerProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerTableCellTrigger
    v-bind="{ ...$attrs, class: styles.tableCellTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerTableCellTrigger>
</template>
