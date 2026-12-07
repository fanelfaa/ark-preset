<script setup lang="ts">
import {
  ColorPickerChannelSliderLabel as ArkColorPickerChannelSliderLabel,
  type ColorPickerChannelSliderLabelProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ColorPickerChannelSliderLabelProps {}
defineProps<Props>();

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerChannelSliderLabel
    v-bind="{ ...$attrs, class: styles.channelSliderLabel({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerChannelSliderLabel>
</template>
