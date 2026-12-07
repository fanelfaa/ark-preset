<script setup lang="ts">
import {
  ToggleIndicator as ArkToggleIndicator,
  type ToggleIndicatorProps,
} from "@ark-ui/vue/toggle";
import type { ClassValue } from "tailwind-variants";
import { toggleVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ToggleIndicatorProps {}
defineProps<Props>();

const styles = toggleVariants();
</script>

<template>
  <ArkToggleIndicator
    v-bind="{ ...$attrs, class: styles.indicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
    <template v-if="$slots.fallback" #fallback><slot name="fallback" /></template>
  </ArkToggleIndicator>
</template>
