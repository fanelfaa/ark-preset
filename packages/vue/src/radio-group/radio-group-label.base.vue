<script setup lang="ts">
import {
  RadioGroupLabel as ArkRadioGroupLabel,
  type RadioGroupLabelProps,
} from "@ark-ui/vue/radio-group";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ RadioGroupLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkRadioGroupLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRadioGroupLabel>
</template>
