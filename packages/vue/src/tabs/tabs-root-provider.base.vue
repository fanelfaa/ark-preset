<script setup lang="ts">
import type { PropType } from "vue";
import {
  TabsRootProvider as ArkTabsRootProvider,
  type TabsRootProviderProps,
} from "@ark-ui/vue/tabs";
import type { ClassValue } from "tailwind-variants";
import { tabsVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: Object as PropType<TabsRootProviderProps["value"]>, required: true },
});

const styles = tabsVariants();
</script>

<template>
  <ArkTabsRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTabsRootProvider>
</template>
