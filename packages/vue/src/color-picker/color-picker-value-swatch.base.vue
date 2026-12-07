<script setup lang="ts">
import {
  ColorPickerValueSwatch as ArkColorPickerValueSwatch,
  type ColorPickerValueSwatchProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ColorPickerValueSwatchProps {}
defineProps<Props>();

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerValueSwatch
    v-bind="{ ...$attrs, class: styles.valueSwatch({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerValueSwatch>
</template>
