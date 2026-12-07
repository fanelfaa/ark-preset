<script setup lang="ts">
import {
  SliderMarkerGroup as ArkSliderMarkerGroup,
  type SliderMarkerGroupProps,
} from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { sliderVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SliderMarkerGroupProps {}
defineProps<Props>();

const styles = sliderVariants();
</script>

<template>
  <ArkSliderMarkerGroup
    v-bind="{ ...$attrs, class: styles.markerGroup({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderMarkerGroup>
</template>
