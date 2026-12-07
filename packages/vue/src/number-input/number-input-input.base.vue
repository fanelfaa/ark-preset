<script setup lang="ts">
import {
  NumberInputInput as ArkNumberInputInput,
  type NumberInputInputProps,
} from "@ark-ui/vue/number-input";
import type { ClassValue } from "tailwind-variants";
import { numberInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ NumberInputInputProps {}
defineProps<Props>();

const styles = numberInputVariants();
</script>

<template>
  <ArkNumberInputInput
    v-bind="{ ...$attrs, class: styles.input({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkNumberInputInput>
</template>
