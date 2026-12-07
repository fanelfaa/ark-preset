<script setup lang="ts">
import {
  HoverCardContent as ArkHoverCardContent,
  type HoverCardContentProps,
} from "@ark-ui/vue/hover-card";
import type { ClassValue } from "tailwind-variants";
import { hoverCardVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ HoverCardContentProps {}
defineProps<Props>();

const styles = hoverCardVariants();
</script>

<template>
  <ArkHoverCardContent
    v-bind="{
      ...$attrs,
      class: styles.content({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkHoverCardContent>
</template>
