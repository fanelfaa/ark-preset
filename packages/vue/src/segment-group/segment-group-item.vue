<script setup lang="ts">
import type { PropType } from "vue";
import type { SegmentGroupVariants } from "@ark-preset/core";
import { SegmentGroupBase } from "./segment-group.base";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: String, required: true },
  variant: { type: String as PropType<SegmentGroupVariants["variant"]>, default: undefined },
  orientation: {
    type: String as PropType<SegmentGroupVariants["orientation"]>,
    default: undefined,
  },
});
</script>

<template>
  <SegmentGroupBase.Item
    v-bind="$attrs"
    :value="value"
    :variant="variant"
    :orientation="orientation"
  >
    <SegmentGroupBase.ItemText><slot /></SegmentGroupBase.ItemText>
    <SegmentGroupBase.ItemControl />
    <SegmentGroupBase.ItemHiddenInput />
  </SegmentGroupBase.Item>
</template>
