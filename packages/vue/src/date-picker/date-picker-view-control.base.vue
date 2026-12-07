<script setup lang="ts">
import {
  DatePickerViewControl as ArkDatePickerViewControl,
  type DatePickerViewControlProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerViewControlProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerViewControl
    v-bind="{ ...$attrs, class: styles.viewControl({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerViewControl>
</template>
