<script setup lang="ts">
import {
  MenuItemIndicator as ArkMenuItemIndicator,
  type MenuItemIndicatorProps,
} from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuItemIndicatorProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuItemIndicator
    v-bind="{ ...$attrs, class: styles.itemIndicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuItemIndicator>
</template>
