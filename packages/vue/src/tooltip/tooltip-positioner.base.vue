<script setup lang="ts">
import {
  TooltipPositioner as ArkTooltipPositioner,
  type TooltipPositionerProps,
} from "@ark-ui/vue/tooltip";
import type { ClassValue } from "tailwind-variants";
import { tooltipVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TooltipPositionerProps {}
defineProps<Props>();

const styles = tooltipVariants();
</script>

<template>
  <ArkTooltipPositioner
    v-bind="{
      ...$attrs,
      class: styles.positioner({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTooltipPositioner>
</template>
