<script setup lang="ts">
import {
  DatePickerTrigger as ArkDatePickerTrigger,
  type DatePickerTriggerProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerTriggerProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerTrigger
    v-bind="{ ...$attrs, class: styles.trigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerTrigger>
</template>
