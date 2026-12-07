<script setup lang="ts">
import { AccordionRoot as ArkAccordionRoot, type AccordionRootProps } from "@ark-ui/vue/accordion";
import type { ClassValue } from "tailwind-variants";
import { accordionVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ AccordionRootProps {}
defineProps<Props>();

const styles = accordionVariants();
</script>

<template>
  <ArkAccordionRoot
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkAccordionRoot>
</template>
