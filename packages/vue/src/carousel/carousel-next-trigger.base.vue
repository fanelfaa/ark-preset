<script setup lang="ts">
import {
  CarouselNextTrigger as ArkCarouselNextTrigger,
  type CarouselNextTriggerProps,
} from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CarouselNextTriggerProps {}
defineProps<Props>();

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselNextTrigger
    v-bind="{ ...$attrs, class: styles.nextTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselNextTrigger>
</template>
