<script setup lang="ts">
import {
  SliderValueText as ArkSliderValueText,
  type SliderValueTextProps,
} from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { sliderVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SliderValueTextProps {}
defineProps<Props>();

const styles = sliderVariants();
</script>

<template>
  <ArkSliderValueText
    v-bind="{ ...$attrs, class: styles.valueText({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderValueText>
</template>
