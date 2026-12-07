<script setup lang="ts">
import { PinInputRoot as ArkPinInputRoot, type PinInputRootProps } from "@ark-ui/vue/pin-input";
import type { ClassValue } from "tailwind-variants";
import { pinInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PinInputRootProps {}
defineProps<Props>();

const styles = pinInputVariants();
</script>

<template>
  <ArkPinInputRoot
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPinInputRoot>
</template>
