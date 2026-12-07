<script setup lang="ts">
import {
  DatePickerTableHeader as ArkDatePickerTableHeader,
  type DatePickerTableHeaderProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerTableHeaderProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerTableHeader
    v-bind="{ ...$attrs, class: styles.tableHeader({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerTableHeader>
</template>
