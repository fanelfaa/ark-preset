<script setup lang="ts">
import {
  AccordionItemTrigger as ArkAccordionItemTrigger,
  type AccordionItemTriggerProps,
} from "@ark-ui/vue/accordion";
import type { ClassValue } from "tailwind-variants";
import { accordionVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ AccordionItemTriggerProps {}
defineProps<Props>();

const styles = accordionVariants();
</script>

<template>
  <ArkAccordionItemTrigger
    v-bind="{ ...$attrs, class: styles.itemTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkAccordionItemTrigger>
</template>
