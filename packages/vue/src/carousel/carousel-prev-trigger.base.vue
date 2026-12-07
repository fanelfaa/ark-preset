<script setup lang="ts">
import {
  CarouselPrevTrigger as ArkCarouselPrevTrigger,
  type CarouselPrevTriggerProps,
} from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CarouselPrevTriggerProps {}
defineProps<Props>();

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselPrevTrigger
    v-bind="{ ...$attrs, class: styles.prevTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselPrevTrigger>
</template>
