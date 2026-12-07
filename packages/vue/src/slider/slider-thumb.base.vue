<script setup lang="ts">
import { SliderThumb as ArkSliderThumb } from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { sliderVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ index: number }>();

const styles = sliderVariants();
</script>

<template>
  <ArkSliderThumb
    :index="index"
    v-bind="{ ...$attrs, class: styles.thumb({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderThumb>
</template>
