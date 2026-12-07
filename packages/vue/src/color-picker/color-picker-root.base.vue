<script setup lang="ts">
import {
  ColorPickerRoot as ArkColorPickerRoot,
  type ColorPickerRootProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ColorPickerRootProps {}
defineProps<Props>();

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerRoot
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerRoot>
</template>
