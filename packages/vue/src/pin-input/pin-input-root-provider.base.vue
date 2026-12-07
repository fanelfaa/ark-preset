<script setup lang="ts">
import type { PropType } from "vue";
import {
  PinInputRootProvider as ArkPinInputRootProvider,
  type PinInputRootProviderProps,
} from "@ark-ui/vue/pin-input";
import type { ClassValue } from "tailwind-variants";
import { pinInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: {
    type: Object as PropType<PinInputRootProviderProps["value"]>,
    required: true,
  },
});

const styles = pinInputVariants();
</script>

<template>
  <ArkPinInputRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPinInputRootProvider>
</template>
