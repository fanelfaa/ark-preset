<script setup lang="ts">
import { PinInputLabel as ArkPinInputLabel, type PinInputLabelProps } from "@ark-ui/vue/pin-input";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PinInputLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkPinInputLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPinInputLabel>
</template>
