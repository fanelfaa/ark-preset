<script setup lang="ts">
import {
  DatePickerClearTrigger as ArkDatePickerClearTrigger,
  type DatePickerClearTriggerProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerClearTriggerProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerClearTrigger
    v-bind="{ ...$attrs, class: styles.clearTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerClearTrigger>
</template>
