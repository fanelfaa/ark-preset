<script setup lang="ts">
import { ComboboxItem as ArkComboboxItem } from "@ark-ui/vue/combobox";
import type { ClassValue } from "tailwind-variants";
import { comboboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ item: unknown }>();

const styles = comboboxVariants();
</script>

<template>
  <ArkComboboxItem
    :item="item"
    v-bind="{ ...$attrs, class: styles.item({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkComboboxItem>
</template>
