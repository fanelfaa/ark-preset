<script setup lang="ts">
import {
  ColorPickerSwatchGroup as ArkColorPickerSwatchGroup,
  type ColorPickerSwatchGroupProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ColorPickerSwatchGroupProps {}
defineProps<Props>();

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerSwatchGroup
    v-bind="{ ...$attrs, class: styles.swatchGroup({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerSwatchGroup>
</template>
