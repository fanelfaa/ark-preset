<script setup lang="ts">
import {
  RadioGroupItemControl as ArkRadioGroupItemControl,
  type RadioGroupItemControlProps,
} from "@ark-ui/vue/radio-group";
import type { ClassValue } from "tailwind-variants";
import { radioGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ RadioGroupItemControlProps {}
defineProps<Props>();

const styles = radioGroupVariants();
</script>

<template>
  <ArkRadioGroupItemControl
    v-bind="{ ...$attrs, class: styles.itemControl({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRadioGroupItemControl>
</template>
