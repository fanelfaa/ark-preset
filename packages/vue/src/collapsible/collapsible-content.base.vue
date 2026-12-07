<script setup lang="ts">
import {
  CollapsibleContent as ArkCollapsibleContent,
  type CollapsibleContentProps,
} from "@ark-ui/vue/collapsible";
import type { ClassValue } from "tailwind-variants";
import { collapsibleVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CollapsibleContentProps {}
defineProps<Props>();

const styles = collapsibleVariants();
</script>

<template>
  <ArkCollapsibleContent
    v-bind="{ ...$attrs, class: styles.content({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCollapsibleContent>
</template>
