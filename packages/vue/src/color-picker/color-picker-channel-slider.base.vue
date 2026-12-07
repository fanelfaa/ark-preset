<script setup lang="ts">
import type { PropType } from "vue";
import {
  ColorPickerChannelSlider as ArkColorPickerChannelSlider,
  type ColorPickerChannelSliderProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  channel: { type: String as PropType<ColorPickerChannelSliderProps["channel"]>, required: true },
});

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerChannelSlider
    :channel="channel"
    v-bind="{ ...$attrs, class: styles.channelSlider({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerChannelSlider>
</template>
