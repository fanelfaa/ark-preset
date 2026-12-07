<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { DatePickerInput as ArkDatePickerInput } from "@ark-ui/vue/date-picker";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ error?: boolean }>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerInput
    v-bind="{ ...$attrs, class: styles.input({ error, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerInput>
</template>
