<script setup lang="ts">
import {
  TooltipArrowTip as ArkTooltipArrowTip,
  type TooltipArrowTipProps,
} from "@ark-ui/vue/tooltip";
import type { ClassValue } from "tailwind-variants";
import { tooltipVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TooltipArrowTipProps {}
defineProps<Props>();

const styles = tooltipVariants();
</script>

<template>
  <ArkTooltipArrowTip
    v-bind="{
      ...$attrs,
      class: styles.arrowTip({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTooltipArrowTip>
</template>
