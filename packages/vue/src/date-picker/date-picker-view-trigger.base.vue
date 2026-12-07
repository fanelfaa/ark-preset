<script setup lang="ts">
import {
  DatePickerViewTrigger as ArkDatePickerViewTrigger,
  type DatePickerViewTriggerProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerViewTriggerProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerViewTrigger
    v-bind="{ ...$attrs, class: styles.viewTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerViewTrigger>
</template>
