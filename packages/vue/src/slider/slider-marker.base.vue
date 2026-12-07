<script setup lang="ts">
import { SliderMarker as ArkSliderMarker } from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { sliderVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ value: number }>();

const styles = sliderVariants();
</script>

<template>
  <ArkSliderMarker
    :value="value"
    v-bind="{ ...$attrs, class: styles.marker({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderMarker>
</template>
