<script setup lang="ts">
import {
  MenuItemGroupLabel as ArkMenuItemGroupLabel,
  type MenuItemGroupLabelProps,
} from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuItemGroupLabelProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuItemGroupLabel
    v-bind="{ ...$attrs, class: styles.itemGroupLabel({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuItemGroupLabel>
</template>
