<script setup lang="ts">
import {
  CheckboxControl as ArkCheckboxControl,
  type CheckboxControlProps,
} from "@ark-ui/vue/checkbox";
import type { ClassValue } from "tailwind-variants";
import { checkboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CheckboxControlProps {}
defineProps<Props>();

const styles = checkboxVariants();
</script>

<template>
  <ArkCheckboxControl
    v-bind="{ ...$attrs, class: styles.control({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCheckboxControl>
</template>
