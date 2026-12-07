<script setup lang="ts">
import {
  CarouselItemGroup as ArkCarouselItemGroup,
  type CarouselItemGroupProps,
} from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CarouselItemGroupProps {}
defineProps<Props>();

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselItemGroup
    v-bind="{ ...$attrs, class: styles.itemGroup({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselItemGroup>
</template>
