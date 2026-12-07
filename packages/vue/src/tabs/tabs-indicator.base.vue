<script setup lang="ts">
import { TabIndicator as ArkTabIndicator, type TabIndicatorProps } from "@ark-ui/vue/tabs";
import type { ClassValue } from "tailwind-variants";
import { tabsVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TabIndicatorProps {}
defineProps<Props>();

const styles = tabsVariants();
</script>

<template>
  <ArkTabIndicator
    v-bind="{ ...$attrs, class: styles.indicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTabIndicator>
</template>
