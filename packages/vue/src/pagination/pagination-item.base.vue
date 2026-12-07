<script setup lang="ts">
import { inject, type PropType } from "vue";
import { PaginationItem as ArkPaginationItem } from "@ark-ui/vue/pagination";
import type { ClassValue } from "tailwind-variants";
import { paginationVariants, type PaginationVariants } from "@ark-preset/core";
import { paginationSizeKey } from "./pagination-context";

defineOptions({ inheritAttrs: false });

defineProps({
  type: { type: String as PropType<"page">, required: true },
  value: { type: Number, required: true },
  size: { type: String as PropType<PaginationVariants["size"]>, default: undefined },
});

const ctxSize = inject(paginationSizeKey, undefined);
const styles = paginationVariants();
</script>

<template>
  <ArkPaginationItem
    :type="type"
    :value="value"
    v-bind="{
      ...$attrs,
      class: styles.item({ size: size ?? ctxSize, class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPaginationItem>
</template>
