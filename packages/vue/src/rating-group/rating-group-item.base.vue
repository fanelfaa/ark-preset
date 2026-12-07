<script setup lang="ts">
import { inject, type PropType } from "vue";
import { RatingGroupItem as ArkRatingGroupItem } from "@ark-ui/vue/rating-group";
import type { ClassValue } from "tailwind-variants";
import { ratingGroupVariants, type RatingGroupVariants } from "@ark-preset/core";
import { ratingGroupVariantKey } from "./rating-group-context";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  index: { type: Number, required: true },
  size: { type: String as PropType<RatingGroupVariants["size"]>, default: undefined },
  orientation: { type: String as PropType<RatingGroupVariants["orientation"]>, default: undefined },
});

const ctx = inject(ratingGroupVariantKey, {});
const styles = ratingGroupVariants();
</script>

<template>
  <ArkRatingGroupItem
    :index="index"
    v-bind="{
      ...$attrs,
      class: styles.item({
        size: props.size ?? ctx.size,
        orientation: props.orientation ?? ctx.orientation,
        class: $attrs.class as ClassValue,
      }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRatingGroupItem>
</template>
