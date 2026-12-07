<script setup lang="ts">
import { inject, type PropType } from "vue";
import { SegmentGroupItem as ArkSegmentGroupItem } from "@ark-ui/vue/segment-group";
import type { ClassValue } from "tailwind-variants";
import { segmentGroupVariants, type SegmentGroupVariants } from "@ark-preset/core";
import { segmentGroupVariantKey } from "./segment-group-context";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: String, required: true },
  variant: { type: String as PropType<SegmentGroupVariants["variant"]>, default: undefined },
  orientation: {
    type: String as PropType<SegmentGroupVariants["orientation"]>,
    default: undefined,
  },
});

const ctx = inject(segmentGroupVariantKey, null);

const styles = segmentGroupVariants();
</script>

<template>
  <ArkSegmentGroupItem
    :value="value"
    v-bind="{
      ...$attrs,
      class: styles.item({
        variant: variant ?? ctx?.variant.value,
        orientation: orientation ?? ctx?.orientation.value,
        class: $attrs.class as ClassValue,
      }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSegmentGroupItem>
</template>
