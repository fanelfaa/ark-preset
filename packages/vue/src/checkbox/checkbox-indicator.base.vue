<script setup lang="ts">
import {
  CheckboxIndicator as ArkCheckboxIndicator,
  type CheckboxIndicatorProps,
} from "@ark-ui/vue/checkbox";
import type { ClassValue } from "tailwind-variants";
import { checkboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CheckboxIndicatorProps {}
defineProps<Props>();

const styles = checkboxVariants();
</script>

<template>
  <ArkCheckboxIndicator
    v-bind="{ ...$attrs, class: styles.indicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCheckboxIndicator>
</template>
