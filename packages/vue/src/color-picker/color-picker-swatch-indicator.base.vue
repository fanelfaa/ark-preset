<script setup lang="ts">
import {
  ColorPickerSwatchIndicator as ArkColorPickerSwatchIndicator,
  type ColorPickerSwatchIndicatorProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ColorPickerSwatchIndicatorProps {}
defineProps<Props>();

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerSwatchIndicator
    v-bind="{ ...$attrs, class: styles.swatchIndicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerSwatchIndicator>
</template>
