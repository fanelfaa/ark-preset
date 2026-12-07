<script setup lang="ts">
import { ComboboxEmpty as ArkComboboxEmpty, type ComboboxEmptyProps } from "@ark-ui/vue/combobox";
import type { ClassValue } from "tailwind-variants";
import { comboboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ComboboxEmptyProps {}
defineProps<Props>();

const styles = comboboxVariants();
</script>

<template>
  <ArkComboboxEmpty
    v-bind="{ ...$attrs, class: styles.empty({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkComboboxEmpty>
</template>
