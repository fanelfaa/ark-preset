<script setup lang="ts">
import type { PropType } from "vue";
import {
  CarouselRootProvider as ArkCarouselRootProvider,
  type CarouselRootProviderProps,
} from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: Object as PropType<CarouselRootProviderProps["value"]>, required: true },
});

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselRootProvider>
</template>
