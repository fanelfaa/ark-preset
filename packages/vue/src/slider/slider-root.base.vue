<script setup lang="ts">
import { SliderRoot as ArkSliderRoot, type SliderRootProps } from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { sliderVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SliderRootProps {}
defineProps<Props>();

const styles = sliderVariants();
</script>

<template>
  <ArkSliderRoot v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }">
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderRoot>
</template>
