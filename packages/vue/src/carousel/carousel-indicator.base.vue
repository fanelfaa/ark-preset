<script setup lang="ts">
import { CarouselIndicator as ArkCarouselIndicator } from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  index: { type: Number, required: true },
});

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselIndicator
    :index="index"
    v-bind="{ ...$attrs, class: styles.indicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselIndicator>
</template>
