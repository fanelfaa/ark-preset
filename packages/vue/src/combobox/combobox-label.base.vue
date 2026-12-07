<script setup lang="ts">
import { ComboboxLabel as ArkComboboxLabel } from "@ark-ui/vue/combobox";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ error?: boolean }>();
</script>

<template>
  <ArkComboboxLabel
    v-bind="{ ...$attrs, class: labelVariants({ error, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkComboboxLabel>
</template>
