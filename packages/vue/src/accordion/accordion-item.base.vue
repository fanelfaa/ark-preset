<script setup lang="ts">
import type { PropType } from "vue";
import { AccordionItem as ArkAccordionItem } from "@ark-ui/vue/accordion";
import type { ClassValue } from "tailwind-variants";
import { accordionVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: String, required: true },
});

const styles = accordionVariants();
</script>

<template>
  <ArkAccordionItem
    :value="value"
    v-bind="{ ...$attrs, class: styles.item({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkAccordionItem>
</template>
