<script setup lang="ts">
import {
  AccordionItemIndicator as ArkAccordionItemIndicator,
  type AccordionItemIndicatorProps,
} from "@ark-ui/vue/accordion";
import type { ClassValue } from "tailwind-variants";
import { accordionVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ AccordionItemIndicatorProps {}
defineProps<Props>();

const styles = accordionVariants();
</script>

<template>
  <ArkAccordionItemIndicator
    v-bind="{ ...$attrs, class: styles.itemIndicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkAccordionItemIndicator>
</template>
