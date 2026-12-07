<script setup lang="ts">
import { SliderControl as ArkSliderControl, type SliderControlProps } from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { sliderVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SliderControlProps {}
defineProps<Props>();

const styles = sliderVariants();
</script>

<template>
  <ArkSliderControl
    v-bind="{ ...$attrs, class: styles.control({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderControl>
</template>
