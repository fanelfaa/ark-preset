<script setup lang="ts">
import { ProgressLabel as ArkProgressLabel, type ProgressLabelProps } from "@ark-ui/vue/progress";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ProgressLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkProgressLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkProgressLabel>
</template>
