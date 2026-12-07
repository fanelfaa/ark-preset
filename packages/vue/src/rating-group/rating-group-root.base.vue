<script setup lang="ts">
import { provide, type PropType } from "vue";
import { RatingGroupRoot as ArkRatingGroupRoot } from "@ark-ui/vue/rating-group";
import type { ClassValue } from "tailwind-variants";
import { ratingGroupVariants, type RatingGroupVariants } from "@ark-preset/core";
import { ratingGroupVariantKey } from "./rating-group-context";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  size: { type: String as PropType<RatingGroupVariants["size"]>, default: undefined },
  orientation: { type: String as PropType<RatingGroupVariants["orientation"]>, default: undefined },
});

provide(ratingGroupVariantKey, props);

const styles = ratingGroupVariants();
</script>

<template>
  <ArkRatingGroupRoot
    v-bind="{
      ...$attrs,
      class: styles.root({ size, orientation, class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRatingGroupRoot>
</template>
