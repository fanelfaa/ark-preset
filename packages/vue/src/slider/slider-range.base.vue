<script setup lang="ts">
import { SliderRange as ArkSliderRange, type SliderRangeProps } from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { sliderVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SliderRangeProps {}
defineProps<Props>();

const styles = sliderVariants();
</script>

<template>
  <ArkSliderRange
    v-bind="{ ...$attrs, class: styles.range({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderRange>
</template>
