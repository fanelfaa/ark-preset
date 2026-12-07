<script setup lang="ts">
import {
  PinInputControl as ArkPinInputControl,
  type PinInputControlProps,
} from "@ark-ui/vue/pin-input";
import type { ClassValue } from "tailwind-variants";
import { pinInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PinInputControlProps {}
defineProps<Props>();

const styles = pinInputVariants();
</script>

<template>
  <ArkPinInputControl
    v-bind="{ ...$attrs, class: styles.control({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPinInputControl>
</template>
