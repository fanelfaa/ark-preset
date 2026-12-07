<script setup lang="ts">
import {
  ScrollAreaViewport as ArkScrollAreaViewport,
  type ScrollAreaViewportProps,
} from "@ark-ui/vue/scroll-area";
import type { ClassValue } from "tailwind-variants";
import { scrollAreaVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ScrollAreaViewportProps {}
defineProps<Props>();

const styles = scrollAreaVariants();
</script>

<template>
  <ArkScrollAreaViewport
    v-bind="{ ...$attrs, class: styles.viewport({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkScrollAreaViewport>
</template>
