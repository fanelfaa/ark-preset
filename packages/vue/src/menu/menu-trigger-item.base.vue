<script setup lang="ts">
import { MenuTriggerItem as ArkMenuTriggerItem, type MenuTriggerItemProps } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuTriggerItemProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuTriggerItem
    v-bind="{ ...$attrs, class: styles.triggerItem({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuTriggerItem>
</template>
