<script setup lang="ts">
import {
  ScrollAreaThumb as ArkScrollAreaThumb,
  type ScrollAreaThumbProps,
} from "@ark-ui/vue/scroll-area";
import type { ClassValue } from "tailwind-variants";
import { scrollAreaVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ScrollAreaThumbProps {}
defineProps<Props>();

const styles = scrollAreaVariants();
</script>

<template>
  <ArkScrollAreaThumb
    v-bind="{ ...$attrs, class: styles.thumb({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkScrollAreaThumb>
</template>
