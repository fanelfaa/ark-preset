<script setup lang="ts">
import { PinInputInput as ArkPinInputInput } from "@ark-ui/vue/pin-input";
import type { ClassValue } from "tailwind-variants";
import { pinInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ index: number }>();

const styles = pinInputVariants();
</script>

<template>
  <ArkPinInputInput
    :index="index"
    v-bind="{ ...$attrs, class: styles.input({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPinInputInput>
</template>
