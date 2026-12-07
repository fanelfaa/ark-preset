<script setup lang="ts">
import {
  ScrollAreaCorner as ArkScrollAreaCorner,
  type ScrollAreaCornerProps,
} from "@ark-ui/vue/scroll-area";
import type { ClassValue } from "tailwind-variants";
import { scrollAreaVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ScrollAreaCornerProps {}
defineProps<Props>();

const styles = scrollAreaVariants();
</script>

<template>
  <ArkScrollAreaCorner
    v-bind="{ ...$attrs, class: styles.corner({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkScrollAreaCorner>
</template>
