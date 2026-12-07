<script setup lang="ts">
import {
  CollapsibleIndicator as ArkCollapsibleIndicator,
  type CollapsibleIndicatorProps,
} from "@ark-ui/vue/collapsible";
import type { ClassValue } from "tailwind-variants";
import { collapsibleVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CollapsibleIndicatorProps {}
defineProps<Props>();

const styles = collapsibleVariants();
</script>

<template>
  <ArkCollapsibleIndicator
    v-bind="{ ...$attrs, class: styles.indicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCollapsibleIndicator>
</template>
