<script setup lang="ts">
import {
  CarouselAutoplayTrigger as ArkCarouselAutoplayTrigger,
  type CarouselAutoplayTriggerProps,
} from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CarouselAutoplayTriggerProps {}
defineProps<Props>();

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselAutoplayTrigger
    v-bind="{ ...$attrs, class: styles.autoplayTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselAutoplayTrigger>
</template>
