<script setup lang="ts">
import { TooltipContent as ArkTooltipContent, type TooltipContentProps } from "@ark-ui/vue/tooltip";
import type { ClassValue } from "tailwind-variants";
import { tooltipVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TooltipContentProps {}
defineProps<Props>();

const styles = tooltipVariants();
</script>

<template>
  <ArkTooltipContent
    v-bind="{
      ...$attrs,
      class: styles.content({ class: $attrs.class as ClassValue }),
      style: [{ '--arrow-size': '10px' }, $attrs.style],
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTooltipContent>
</template>
