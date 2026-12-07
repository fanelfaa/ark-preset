<script setup lang="ts">
import type { PropType } from "vue";
import {
  ColorPickerChannelInput as ArkColorPickerChannelInput,
  type ColorPickerChannelInputProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  channel: { type: String as PropType<ColorPickerChannelInputProps["channel"]>, required: true },
});

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerChannelInput
    :channel="channel"
    v-bind="{ ...$attrs, class: styles.channelInput({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerChannelInput>
</template>
