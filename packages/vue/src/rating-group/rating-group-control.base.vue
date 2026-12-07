<script setup lang="ts">
import {
  RatingGroupControl as ArkRatingGroupControl,
  type RatingGroupControlProps,
} from "@ark-ui/vue/rating-group";
import type { ClassValue } from "tailwind-variants";
import { ratingGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ RatingGroupControlProps {}
defineProps<Props>();

const styles = ratingGroupVariants();
</script>

<template>
  <ArkRatingGroupControl
    v-bind="{ ...$attrs, class: styles.control({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRatingGroupControl>
</template>
