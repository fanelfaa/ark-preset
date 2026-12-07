<script setup lang="ts">
import {
  AccordionItemContent as ArkAccordionItemContent,
  type AccordionItemContentProps,
} from "@ark-ui/vue/accordion";
import type { ClassValue } from "tailwind-variants";
import { accordionVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ AccordionItemContentProps {}
defineProps<Props>();

const styles = accordionVariants();
</script>

<template>
  <ArkAccordionItemContent
    v-bind="{ ...$attrs, class: styles.itemContent({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkAccordionItemContent>
</template>
