<script setup lang="ts">
import {
  DatePickerRangeText as ArkDatePickerRangeText,
  type DatePickerRangeTextProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerRangeTextProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerRangeText
    v-bind="{ ...$attrs, class: styles.rangeText({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerRangeText>
</template>
