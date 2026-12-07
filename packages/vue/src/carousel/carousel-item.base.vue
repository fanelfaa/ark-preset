<script setup lang="ts">
import { CarouselItem as ArkCarouselItem } from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  index: { type: Number, required: true },
});

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselItem
    :index="index"
    v-bind="{ ...$attrs, class: styles.item({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselItem>
</template>
