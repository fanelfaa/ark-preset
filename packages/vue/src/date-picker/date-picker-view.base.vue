<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import {
  DatePickerView as ArkDatePickerView,
  type DatePickerDateView,
} from "@ark-ui/vue/date-picker";
import { datePickerVariants } from "@ark-preset/core";
import type { PropType } from "vue";

defineOptions({ inheritAttrs: false });

defineProps({
  view: { type: String as PropType<DatePickerDateView>, required: true },
});

const styles = datePickerVariants();
</script>

<template>
  <ArkDatePickerView
    :view="view"
    v-bind="{ ...$attrs, class: styles.view({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDatePickerView>
</template>
