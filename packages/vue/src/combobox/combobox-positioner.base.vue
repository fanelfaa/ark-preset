<script setup lang="ts">
import {
  ComboboxPositioner as ArkComboboxPositioner,
  type ComboboxPositionerProps,
} from "@ark-ui/vue/combobox";
import type { ClassValue } from "tailwind-variants";
import { comboboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ComboboxPositionerProps {}
defineProps<Props>();

const styles = comboboxVariants();
</script>

<template>
  <ArkComboboxPositioner
    v-bind="{ ...$attrs, class: styles.positioner({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkComboboxPositioner>
</template>
