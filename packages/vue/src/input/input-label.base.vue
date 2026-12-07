<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { FieldLabel as ArkFieldLabel } from "@ark-ui/vue/field";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });
</script>

<template>
  <ArkFieldLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkFieldLabel>
</template>
