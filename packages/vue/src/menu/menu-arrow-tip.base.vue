<script setup lang="ts">
import { MenuArrowTip as ArkMenuArrowTip, type MenuArrowTipProps } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuArrowTipProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuArrowTip
    v-bind="{ ...$attrs, class: styles.arrowTip({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuArrowTip>
</template>
