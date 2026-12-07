<script setup lang="ts">
import type { PropType } from "vue";
import {
  ColorPickerSwatchTrigger as ArkColorPickerSwatchTrigger,
  type ColorPickerSwatchTriggerProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: {
    type: [String, Object] as PropType<ColorPickerSwatchTriggerProps["value"]>,
    required: true,
  },
});

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerSwatchTrigger
    :value="value"
    v-bind="{ ...$attrs, class: styles.swatch({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerSwatchTrigger>
</template>
