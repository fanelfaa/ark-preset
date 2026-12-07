<script setup lang="ts">
import {
  NumberInputScrubber as ArkNumberInputScrubber,
  type NumberInputScrubberProps,
} from "@ark-ui/vue/number-input";
import type { ClassValue } from "tailwind-variants";
import { numberInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ NumberInputScrubberProps {}
defineProps<Props>();

const styles = numberInputVariants();
</script>

<template>
  <ArkNumberInputScrubber
    v-bind="{ ...$attrs, class: styles.scrubber({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkNumberInputScrubber>
</template>
