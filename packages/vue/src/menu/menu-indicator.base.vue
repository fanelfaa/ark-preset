<script setup lang="ts">
import { MenuIndicator as ArkMenuIndicator, type MenuIndicatorProps } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuIndicatorProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuIndicator
    v-bind="{ ...$attrs, class: styles.indicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuIndicator>
</template>
