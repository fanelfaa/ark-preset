<script setup lang="ts">
import {
  ColorPickerChannelSliderThumb as ArkColorPickerChannelSliderThumb,
  type ColorPickerChannelSliderThumbProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ColorPickerChannelSliderThumbProps {}
defineProps<Props>();

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerChannelSliderThumb
    v-bind="{ ...$attrs, class: styles.channelSliderThumb({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerChannelSliderThumb>
</template>
