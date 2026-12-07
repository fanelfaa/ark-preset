<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { SelectLabel as ArkSelectLabel } from "@ark-ui/vue/select";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ error?: boolean }>();
</script>

<template>
  <ArkSelectLabel
    v-bind="{ ...$attrs, class: labelVariants({ error, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectLabel>
</template>
