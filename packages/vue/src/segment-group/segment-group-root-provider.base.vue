<script setup lang="ts">
import { provide, toRef, type PropType } from "vue";
import {
  SegmentGroupRootProvider as ArkSegmentGroupRootProvider,
  type SegmentGroupRootProviderProps,
} from "@ark-ui/vue/segment-group";
import type { ClassValue } from "tailwind-variants";
import { segmentGroupVariants, type SegmentGroupVariants } from "@ark-preset/core";
import { segmentGroupVariantKey } from "./segment-group-context";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  value: { type: Object as PropType<SegmentGroupRootProviderProps["value"]>, required: true },
  variant: { type: String as PropType<SegmentGroupVariants["variant"]>, default: undefined },
  orientation: {
    type: String as PropType<SegmentGroupVariants["orientation"]>,
    default: undefined,
  },
});

provide(segmentGroupVariantKey, {
  variant: toRef(() => props.variant),
  orientation: toRef(() => props.orientation),
});

const styles = segmentGroupVariants();
</script>

<template>
  <ArkSegmentGroupRootProvider
    :value="value"
    v-bind="{
      ...$attrs,
      class: styles.root({ variant, orientation, class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSegmentGroupRootProvider>
</template>
