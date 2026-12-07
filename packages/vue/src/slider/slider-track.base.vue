<script setup lang="ts">
import { SliderTrack as ArkSliderTrack, type SliderTrackProps } from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { sliderVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SliderTrackProps {}
defineProps<Props>();

const styles = sliderVariants();
</script>

<template>
  <ArkSliderTrack
    v-bind="{ ...$attrs, class: styles.track({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderTrack>
</template>
