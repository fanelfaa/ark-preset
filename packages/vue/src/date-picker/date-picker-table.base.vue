<script setup lang="ts">
import {
  DatePickerTable as ArkDatePickerTable,
  type DatePickerTableProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerTableProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerTable
    v-bind="{ ...$attrs, class: styles.table({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerTable>
</template>
