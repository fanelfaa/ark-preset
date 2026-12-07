<script setup lang="ts">
import type { PropType } from "vue";
import {
  RadioGroupRootProvider as ArkRadioGroupRootProvider,
  type RadioGroupRootProviderProps,
} from "@ark-ui/vue/radio-group";
import type { ClassValue } from "tailwind-variants";
import { radioGroupVariants, type RadioGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: {
    type: Object as PropType<RadioGroupRootProviderProps["value"]>,
    required: true,
  },
  orientation: { type: String as PropType<RadioGroupVariants["orientation"]>, default: undefined },
});

const styles = radioGroupVariants();
</script>

<template>
  <ArkRadioGroupRootProvider
    :value="value"
    v-bind="{
      ...$attrs,
      class: styles.root({ orientation, class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRadioGroupRootProvider>
</template>
