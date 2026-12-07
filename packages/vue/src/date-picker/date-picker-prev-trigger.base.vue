<script setup lang="ts">
import {
  DatePickerPrevTrigger as ArkDatePickerPrevTrigger,
  type DatePickerPrevTriggerProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerPrevTriggerProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerPrevTrigger
    v-bind="{ ...$attrs, class: styles.navTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerPrevTrigger>
</template>
