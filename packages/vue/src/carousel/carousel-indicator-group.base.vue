<script setup lang="ts">
import {
  CarouselIndicatorGroup as ArkCarouselIndicatorGroup,
  type CarouselIndicatorGroupProps,
} from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CarouselIndicatorGroupProps {}
defineProps<Props>();

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselIndicatorGroup
    v-bind="{ ...$attrs, class: styles.indicatorGroup({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselIndicatorGroup>
</template>
