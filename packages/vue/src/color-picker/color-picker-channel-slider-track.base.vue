<script setup lang="ts">
import {
  ColorPickerChannelSliderTrack as ArkColorPickerChannelSliderTrack,
  type ColorPickerChannelSliderTrackProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ColorPickerChannelSliderTrackProps {}
defineProps<Props>();

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerChannelSliderTrack
    v-bind="{ ...$attrs, class: styles.channelSliderTrack({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerChannelSliderTrack>
</template>
