<script setup lang="ts">
import {
  DatePickerNextTrigger as ArkDatePickerNextTrigger,
  type DatePickerNextTriggerProps,
} from "@ark-ui/vue/date-picker";
import type { ClassValue } from "tailwind-variants";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DatePickerNextTriggerProps {}
defineProps<Props>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerNextTrigger
    v-bind="{ ...$attrs, class: styles.navTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerNextTrigger>
</template>
