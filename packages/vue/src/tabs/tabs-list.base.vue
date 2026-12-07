<script setup lang="ts">
import { TabList as ArkTabList, type TabListProps } from "@ark-ui/vue/tabs";
import type { ClassValue } from "tailwind-variants";
import { tabsVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TabListProps {}
defineProps<Props>();

const styles = tabsVariants();
</script>

<template>
  <ArkTabList v-bind="{ ...$attrs, class: styles.list({ class: $attrs.class as ClassValue }) }">
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTabList>
</template>
