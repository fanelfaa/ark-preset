<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { DatePickerControl as ArkDatePickerControl } from "@ark-ui/vue/date-picker";
import { datePickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ error?: boolean }>();

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerControl
    v-bind="{ ...$attrs, class: styles.control({ error, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerControl>
</template>
