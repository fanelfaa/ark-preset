<script setup lang="ts">
import type { PropType } from "vue";
import {
  AccordionRootProvider as ArkAccordionRootProvider,
  type AccordionRootProviderProps,
} from "@ark-ui/vue/accordion";
import type { ClassValue } from "tailwind-variants";
import { accordionVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: Object as PropType<AccordionRootProviderProps["value"]>, required: true },
});

const styles = accordionVariants();
</script>

<template>
  <ArkAccordionRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkAccordionRootProvider>
</template>
