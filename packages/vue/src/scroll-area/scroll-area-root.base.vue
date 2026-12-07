<script setup lang="ts">
import {
  ScrollAreaRoot as ArkScrollAreaRoot,
  type ScrollAreaRootProps,
} from "@ark-ui/vue/scroll-area";
import type { ClassValue } from "tailwind-variants";
import { scrollAreaVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ScrollAreaRootProps {}
defineProps<Props>();

const styles = scrollAreaVariants();
</script>

<template>
  <ArkScrollAreaRoot
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkScrollAreaRoot>
</template>
