<script setup lang="ts">
import {
  DatePickerTableRow as ArkDatePickerTableRow,
  type DatePickerTableRowProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerTableRowProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerTableRow
    v-bind="{ ...$attrs, class: styles.tableRow({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerTableRow>
</template>
