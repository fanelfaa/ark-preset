<script setup lang="ts">
import {
  ColorPickerContent as ArkColorPickerContent,
  type ColorPickerContentProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ColorPickerContentProps {}
defineProps<Props>();

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerContent
    v-bind="{ ...$attrs, class: styles.content({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerContent>
</template>
