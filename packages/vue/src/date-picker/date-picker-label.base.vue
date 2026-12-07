<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { DatePickerLabel as ArkDatePickerLabel } from "@ark-ui/vue/date-picker";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ error?: boolean }>();
</script>

<template>
  <ArkDatePickerLabel
    v-bind="{ ...$attrs, class: labelVariants({ error, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerLabel>
</template>
