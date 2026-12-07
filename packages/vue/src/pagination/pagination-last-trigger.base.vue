<script setup lang="ts">
import {
  PaginationLastTrigger as ArkPaginationLastTrigger,
  type PaginationLastTriggerProps,
} from "@ark-ui/vue/pagination";
import type { ClassValue } from "tailwind-variants";
import { paginationVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PaginationLastTriggerProps {}
defineProps<Props>();

const styles = paginationVariants();
</script>

<template>
  <ArkPaginationLastTrigger
    v-bind="{ ...$attrs, class: styles.trigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPaginationLastTrigger>
</template>
