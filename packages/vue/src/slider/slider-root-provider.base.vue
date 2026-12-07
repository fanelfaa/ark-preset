<script setup lang="ts">
import type { PropType } from "vue";
import {
  SliderRootProvider as ArkSliderRootProvider,
  type SliderRootProviderProps,
} from "@ark-ui/vue/slider";
import type { ClassValue } from "tailwind-variants";
import { sliderVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: {
    type: Object as PropType<SliderRootProviderProps["value"]>,
    required: true,
  },
});

const styles = sliderVariants();
</script>

<template>
  <ArkSliderRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSliderRootProvider>
</template>
