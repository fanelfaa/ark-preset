<script setup lang="ts">
import { FieldLabel as ArkFieldLabel, type FieldLabelProps } from "@ark-ui/vue/field";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ FieldLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkFieldLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkFieldLabel>
</template>
