<script setup lang="ts">
import {
  NumberInputDecrementTrigger as ArkNumberInputDecrementTrigger,
  type NumberInputDecrementTriggerProps,
} from "@ark-ui/vue/number-input";
import type { ClassValue } from "tailwind-variants";
import { numberInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ NumberInputDecrementTriggerProps {}
defineProps<Props>();

const styles = numberInputVariants();
</script>

<template>
  <ArkNumberInputDecrementTrigger
    v-bind="{ ...$attrs, class: styles.decrementTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkNumberInputDecrementTrigger>
</template>
