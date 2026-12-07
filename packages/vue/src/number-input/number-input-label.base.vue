<script setup lang="ts">
import {
  NumberInputLabel as ArkNumberInputLabel,
  type NumberInputLabelProps,
} from "@ark-ui/vue/number-input";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ NumberInputLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkNumberInputLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkNumberInputLabel>
</template>
