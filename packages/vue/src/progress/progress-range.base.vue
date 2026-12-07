<script setup lang="ts">
import { ProgressRange as ArkProgressRange, type ProgressRangeProps } from "@ark-ui/vue/progress";
import type { ClassValue } from "tailwind-variants";
import { progressVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ProgressRangeProps {}
defineProps<Props>();

const styles = progressVariants();
</script>

<template>
  <ArkProgressRange
    v-bind="{ ...$attrs, class: styles.range({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkProgressRange>
</template>
