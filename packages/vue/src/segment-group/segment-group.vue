<script setup lang="ts">
import type { PropType } from "vue";
import type { SegmentGroupVariants } from "@ark-preset/core";
import { SegmentGroupBase } from "./segment-group.base";

defineOptions({ inheritAttrs: false });

defineProps({
  variant: { type: String as PropType<SegmentGroupVariants["variant"]>, default: undefined },
  orientation: {
    type: String as PropType<SegmentGroupVariants["orientation"]>,
    default: undefined,
  },
});
</script>

<template>
  <SegmentGroupBase.Root v-bind="$attrs" :variant="variant" :orientation="orientation">
    <SegmentGroupBase.Indicator />
    <slot />
  </SegmentGroupBase.Root>
</template>
