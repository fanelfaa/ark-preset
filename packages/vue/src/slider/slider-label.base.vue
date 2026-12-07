<script setup lang="ts">
import { SliderLabel as ArkSliderLabel, type SliderLabelProps } from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SliderLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkSliderLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderLabel>
</template>
