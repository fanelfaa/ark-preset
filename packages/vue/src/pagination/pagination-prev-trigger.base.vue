<script setup lang="ts">
import {
  PaginationPrevTrigger as ArkPaginationPrevTrigger,
  type PaginationPrevTriggerProps,
} from "@ark-ui/vue/pagination";
import type { ClassValue } from "tailwind-variants";
import { paginationVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PaginationPrevTriggerProps {}
defineProps<Props>();

const styles = paginationVariants();
</script>

<template>
  <ArkPaginationPrevTrigger
    v-bind="{ ...$attrs, class: styles.trigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPaginationPrevTrigger>
</template>
