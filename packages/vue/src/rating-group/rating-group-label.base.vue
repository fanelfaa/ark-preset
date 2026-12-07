<script setup lang="ts">
import {
  RatingGroupLabel as ArkRatingGroupLabel,
  type RatingGroupLabelProps,
} from "@ark-ui/vue/rating-group";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ RatingGroupLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkRatingGroupLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRatingGroupLabel>
</template>
