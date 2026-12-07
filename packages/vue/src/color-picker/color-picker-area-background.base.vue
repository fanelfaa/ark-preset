<script setup lang="ts">
import {
  ColorPickerAreaBackground as ArkColorPickerAreaBackground,
  type ColorPickerAreaBackgroundProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ColorPickerAreaBackgroundProps {}
defineProps<Props>();

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerAreaBackground
    v-bind="{ ...$attrs, class: styles.areaBackground({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerAreaBackground>
</template>
