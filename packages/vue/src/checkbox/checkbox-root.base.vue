<script setup lang="ts">
import { CheckboxRoot as ArkCheckboxRoot, type CheckboxRootProps } from "@ark-ui/vue/checkbox";
import type { ClassValue } from "tailwind-variants";
import { checkboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CheckboxRootProps {}
defineProps<Props>();

const styles = checkboxVariants();
</script>

<template>
  <ArkCheckboxRoot
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkCheckboxRoot>
</template>
