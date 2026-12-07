<script setup lang="ts">
import type { PropType } from "vue";
import { TabContent as ArkTabContent } from "@ark-ui/vue/tabs";
import type { ClassValue } from "tailwind-variants";
import { tabsVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: String, required: true },
});

const styles = tabsVariants();
</script>

<template>
  <ArkTabContent
    :value="value"
    v-bind="{ ...$attrs, class: styles.content({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTabContent>
</template>
