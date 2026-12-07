<script setup lang="ts">
import {
  CollapsibleTrigger as ArkCollapsibleTrigger,
  type CollapsibleTriggerProps,
} from "@ark-ui/vue/collapsible";
import type { ClassValue } from "tailwind-variants";
import { collapsibleVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CollapsibleTriggerProps {}
defineProps<Props>();

const styles = collapsibleVariants();
</script>

<template>
  <ArkCollapsibleTrigger
    v-bind="{ ...$attrs, class: styles.trigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCollapsibleTrigger>
</template>
