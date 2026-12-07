<script setup lang="ts">
import {
  SegmentGroupItemText as ArkSegmentGroupItemText,
  type SegmentGroupItemTextProps,
} from "@ark-ui/vue/segment-group";
import type { ClassValue } from "tailwind-variants";
import { segmentGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SegmentGroupItemTextProps {}
defineProps<Props>();

const styles = segmentGroupVariants();
</script>

<template>
  <ArkSegmentGroupItemText
    v-bind="{ ...$attrs, class: styles.itemText({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSegmentGroupItemText>
</template>
