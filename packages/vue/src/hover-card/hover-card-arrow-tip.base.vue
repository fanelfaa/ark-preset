<script setup lang="ts">
import {
  HoverCardArrowTip as ArkHoverCardArrowTip,
  type HoverCardArrowTipProps,
} from "@ark-ui/vue/hover-card";
import type { ClassValue } from "tailwind-variants";
import { hoverCardVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ HoverCardArrowTipProps {}
defineProps<Props>();

const styles = hoverCardVariants();
</script>

<template>
  <ArkHoverCardArrowTip
    v-bind="{
      ...$attrs,
      class: styles.arrowTip({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkHoverCardArrowTip>
</template>
