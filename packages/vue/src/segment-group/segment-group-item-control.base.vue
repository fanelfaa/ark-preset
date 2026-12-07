<script setup lang="ts">
import {
  SegmentGroupItemControl as ArkSegmentGroupItemControl,
  type SegmentGroupItemControlProps,
} from "@ark-ui/vue/segment-group";
import type { ClassValue } from "tailwind-variants";
import { segmentGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SegmentGroupItemControlProps {}
defineProps<Props>();

const styles = segmentGroupVariants();
</script>

<template>
  <ArkSegmentGroupItemControl
    v-bind="{ ...$attrs, class: styles.itemControl({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSegmentGroupItemControl>
</template>
