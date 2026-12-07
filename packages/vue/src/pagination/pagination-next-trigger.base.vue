<script setup lang="ts">
import {
  PaginationNextTrigger as ArkPaginationNextTrigger,
  type PaginationNextTriggerProps,
} from "@ark-ui/vue/pagination";
import type { ClassValue } from "tailwind-variants";
import { paginationVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PaginationNextTriggerProps {}
defineProps<Props>();

const styles = paginationVariants();
</script>

<template>
  <ArkPaginationNextTrigger
    v-bind="{ ...$attrs, class: styles.trigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPaginationNextTrigger>
</template>
