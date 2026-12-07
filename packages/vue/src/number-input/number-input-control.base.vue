<script setup lang="ts">
import {
  NumberInputControl as ArkNumberInputControl,
  type NumberInputControlProps,
} from "@ark-ui/vue/number-input";
import type { ClassValue } from "tailwind-variants";
import { numberInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ NumberInputControlProps {}
defineProps<Props>();

const styles = numberInputVariants();
</script>

<template>
  <ArkNumberInputControl
    v-bind="{ ...$attrs, class: styles.control({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkNumberInputControl>
</template>
