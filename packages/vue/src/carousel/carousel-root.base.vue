<script setup lang="ts">
import { CarouselRoot as ArkCarouselRoot } from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  slideCount: { type: Number, required: true },
});

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselRoot
    :slide-count="slideCount"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselRoot>
</template>
