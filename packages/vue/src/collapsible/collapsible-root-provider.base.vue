<script setup lang="ts">
import type { PropType } from "vue";
import {
  CollapsibleRootProvider as ArkCollapsibleRootProvider,
  type CollapsibleRootProviderProps,
} from "@ark-ui/vue/collapsible";
import type { ClassValue } from "tailwind-variants";
import { collapsibleVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: Object as PropType<CollapsibleRootProviderProps["value"]>, required: true },
});

const styles = collapsibleVariants();
</script>

<template>
  <ArkCollapsibleRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCollapsibleRootProvider>
</template>
