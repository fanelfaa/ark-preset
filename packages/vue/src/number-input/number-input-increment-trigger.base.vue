<script setup lang="ts">
import {
  NumberInputIncrementTrigger as ArkNumberInputIncrementTrigger,
  type NumberInputIncrementTriggerProps,
} from "@ark-ui/vue/number-input";
import type { ClassValue } from "tailwind-variants";
import { numberInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ NumberInputIncrementTriggerProps {}
defineProps<Props>();

const styles = numberInputVariants();
</script>

<template>
  <ArkNumberInputIncrementTrigger
    v-bind="{ ...$attrs, class: styles.incrementTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkNumberInputIncrementTrigger>
</template>
