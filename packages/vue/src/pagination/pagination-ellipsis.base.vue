<script setup lang="ts">
import { inject, type PropType } from "vue";
import { PaginationEllipsis as ArkPaginationEllipsis } from "@ark-ui/vue/pagination";
import type { ClassValue } from "tailwind-variants";
import { paginationVariants, type PaginationVariants } from "@ark-preset/core";
import { paginationSizeKey } from "./pagination-context";

defineOptions({ inheritAttrs: false });

defineProps({
  index: { type: Number, required: true },
  size: { type: String as PropType<PaginationVariants["size"]>, default: undefined },
});

const ctxSize = inject(paginationSizeKey, undefined);
const styles = paginationVariants();
</script>

<template>
  <ArkPaginationEllipsis
    :index="index"
    v-bind="{
      ...$attrs,
      class: styles.ellipsis({ size: size ?? ctxSize, class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPaginationEllipsis>
</template>
