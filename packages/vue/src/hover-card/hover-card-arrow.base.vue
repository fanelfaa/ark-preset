<script setup lang="ts">
import {
  HoverCardArrow as ArkHoverCardArrow,
  type HoverCardArrowProps,
} from "@ark-ui/vue/hover-card";
import type { ClassValue } from "tailwind-variants";
import { hoverCardVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ HoverCardArrowProps {}
defineProps<Props>();

const styles = hoverCardVariants();
</script>

<template>
  <ArkHoverCardArrow
    v-bind="{
      ...$attrs,
      class: styles.arrow({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkHoverCardArrow>
</template>
