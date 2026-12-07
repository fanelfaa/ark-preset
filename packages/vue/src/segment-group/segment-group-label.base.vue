<script setup lang="ts">
import {
  SegmentGroupLabel as ArkSegmentGroupLabel,
  type SegmentGroupLabelProps,
} from "@ark-ui/vue/segment-group";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SegmentGroupLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkSegmentGroupLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSegmentGroupLabel>
</template>
