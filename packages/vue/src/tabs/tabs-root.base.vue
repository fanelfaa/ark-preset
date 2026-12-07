<script setup lang="ts">
import { TabsRoot as ArkTabsRoot, type TabsRootProps } from "@ark-ui/vue/tabs";
import type { ClassValue } from "tailwind-variants";
import { tabsVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TabsRootProps {}
defineProps<Props>();

const styles = tabsVariants();
</script>

<template>
  <ArkTabsRoot v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }">
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTabsRoot>
</template>
