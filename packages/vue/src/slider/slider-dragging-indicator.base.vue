<script setup lang="ts">
import {
  SliderDraggingIndicator as ArkSliderDraggingIndicator,
  type SliderDraggingIndicatorProps,
} from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { sliderVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SliderDraggingIndicatorProps {}
defineProps<Props>();

const styles = sliderVariants();
</script>

<template>
  <ArkSliderDraggingIndicator
    v-bind="{ ...$attrs, class: styles.draggingIndicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderDraggingIndicator>
</template>
