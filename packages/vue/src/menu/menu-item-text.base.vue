<script setup lang="ts">
import { MenuItemText as ArkMenuItemText, type MenuItemTextProps } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuItemTextProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuItemText
    v-bind="{ ...$attrs, class: styles.itemText({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuItemText>
</template>
