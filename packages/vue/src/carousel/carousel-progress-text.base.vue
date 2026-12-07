<script setup lang="ts">
import {
  CarouselProgressText as ArkCarouselProgressText,
  type CarouselProgressTextProps,
} from "@ark-ui/vue/carousel";
import type { ClassValue } from "tailwind-variants";
import { carouselVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CarouselProgressTextProps {}
defineProps<Props>();

const styles = carouselVariants();
</script>

<template>
  <ArkCarouselProgressText
    v-bind="{ ...$attrs, class: styles.progressText({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCarouselProgressText>
</template>
