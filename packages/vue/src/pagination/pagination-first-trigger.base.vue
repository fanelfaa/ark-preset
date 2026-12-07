<script setup lang="ts">
import {
  PaginationFirstTrigger as ArkPaginationFirstTrigger,
  type PaginationFirstTriggerProps,
} from "@ark-ui/vue/pagination";
import type { ClassValue } from "tailwind-variants";
import { paginationVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PaginationFirstTriggerProps {}
defineProps<Props>();

const styles = paginationVariants();
</script>

<template>
  <ArkPaginationFirstTrigger
    v-bind="{ ...$attrs, class: styles.trigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPaginationFirstTrigger>
</template>
