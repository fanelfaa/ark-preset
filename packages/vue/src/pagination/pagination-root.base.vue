<script setup lang="ts">
import { provide, toRef, type PropType } from "vue";
import { PaginationRoot as ArkPaginationRoot } from "@ark-ui/vue/pagination";
import type { ClassValue } from "tailwind-variants";
import { paginationVariants, type PaginationVariants } from "@ark-preset/core";
import { paginationSizeKey } from "./pagination-context";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  size: { type: String as PropType<PaginationVariants["size"]>, default: undefined },
});

provide(paginationSizeKey, toRef(props, "size"));

const styles = paginationVariants();
</script>

<template>
  <ArkPaginationRoot
    v-bind="{ ...$attrs, class: styles.root({ size, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPaginationRoot>
</template>
