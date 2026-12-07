<script setup lang="ts">
import {
  CarouselControl as ArkCarouselControl,
  type CarouselControlProps,
} from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CarouselControlProps {}
defineProps<Props>();

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselControl
    v-bind="{ ...$attrs, class: styles.control({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselControl>
</template>
