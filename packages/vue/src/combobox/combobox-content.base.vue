<script setup lang="ts">
import {
  ComboboxContent as ArkComboboxContent,
  type ComboboxContentProps,
} from "@ark-ui/vue/combobox";
import type { ClassValue } from "tailwind-variants";
import { comboboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ComboboxContentProps {}
defineProps<Props>();

const styles = comboboxVariants();
</script>

<template>
  <ArkComboboxContent
    v-bind="{ ...$attrs, class: styles.content({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkComboboxContent>
</template>
