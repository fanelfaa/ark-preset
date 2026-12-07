<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import {
  DatePickerTableCell as ArkDatePickerTableCell,
  type DateValue,
} from "@ark-ui/vue/date-picker";
import { datePickerVariants } from "@ark-preset/core";
import type { PropType } from "vue";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: [Number, Object] as PropType<number | DateValue>, required: true },
});

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerTableCell
    :value="value"
    v-bind="{ ...$attrs, class: styles.tableCell({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerTableCell>
</template>
