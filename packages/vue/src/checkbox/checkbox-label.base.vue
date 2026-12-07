<script setup lang="ts">
import { CheckboxLabel as ArkCheckboxLabel, type CheckboxLabelProps } from "@ark-ui/vue/checkbox";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CheckboxLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkCheckboxLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCheckboxLabel>
</template>
