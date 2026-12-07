<script setup lang="ts">
import {
  RadioGroupIndicator as ArkRadioGroupIndicator,
  type RadioGroupIndicatorProps,
} from "@ark-ui/vue/radio-group";
import type { ClassValue } from "tailwind-variants";
import { radioGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ RadioGroupIndicatorProps {}
defineProps<Props>();

const styles = radioGroupVariants();
</script>

<template>
  <ArkRadioGroupIndicator
    v-bind="{ ...$attrs, class: styles.itemIndicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRadioGroupIndicator>
</template>
