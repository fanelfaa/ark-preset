<script setup lang="ts">
import type { PropType } from "vue";
import { TabTrigger as ArkTabTrigger } from "@ark-ui/vue/tabs";
import type { ClassValue } from "tailwind-variants";
import { tabsVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: String, required: true },
});

const styles = tabsVariants();
</script>

<template>
  <ArkTabTrigger
    :value="value"
    v-bind="{ ...$attrs, class: styles.trigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTabTrigger>
</template>
