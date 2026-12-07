<script setup lang="ts">
import { MenuArrow as ArkMenuArrow, type MenuArrowProps } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuArrowProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuArrow v-bind="{ ...$attrs, class: styles.arrow({ class: $attrs.class as ClassValue }) }">
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuArrow>
</template>
