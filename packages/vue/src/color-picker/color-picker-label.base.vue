<script setup lang="ts">
import {
  ColorPickerLabel as ArkColorPickerLabel,
  type ColorPickerLabelProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ColorPickerLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkColorPickerLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerLabel>
</template>
