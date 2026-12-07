<script setup lang="ts">
import { MenuItemGroup as ArkMenuItemGroup, type MenuItemGroupProps } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuItemGroupProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuItemGroup
    v-bind="{ ...$attrs, class: styles.itemGroup({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuItemGroup>
</template>
