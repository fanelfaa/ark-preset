<script setup lang="ts">
import {
  CollapsibleRoot as ArkCollapsibleRoot,
  type CollapsibleRootProps,
} from "@ark-ui/vue/collapsible";
import type { ClassValue } from "tailwind-variants";
import { collapsibleVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CollapsibleRootProps {}
defineProps<Props>();

const styles = collapsibleVariants();
</script>

<template>
  <ArkCollapsibleRoot
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCollapsibleRoot>
</template>
