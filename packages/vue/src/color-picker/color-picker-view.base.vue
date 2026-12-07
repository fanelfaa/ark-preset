<script setup lang="ts">
import type { PropType } from "vue";
import {
  ColorPickerView as ArkColorPickerView,
  type ColorPickerViewProps,
} from "@ark-ui/vue/color-picker";
import type { ClassValue } from "tailwind-variants";
import { colorPickerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  format: { type: String as PropType<ColorPickerViewProps["format"]>, required: true },
});

const styles = colorPickerVariants();
</script>

<template>
  <ArkColorPickerView
    :format="format"
    v-bind="{ ...$attrs, class: styles.view({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkColorPickerView>
</template>
