<script setup lang="ts">
import { TooltipArrow as ArkTooltipArrow, type TooltipArrowProps } from "@ark-ui/vue/tooltip";
import type { ClassValue } from "tailwind-variants";
import { tooltipVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TooltipArrowProps {}
defineProps<Props>();

const styles = tooltipVariants();
</script>

<template>
  <ArkTooltipArrow
    v-bind="{
      ...$attrs,
      class: styles.arrow({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTooltipArrow>
</template>
