<script setup lang="ts">
import {
  RadioGroupItemText as ArkRadioGroupItemText,
  type RadioGroupItemTextProps,
} from "@ark-ui/vue/radio-group";
import type { ClassValue } from "tailwind-variants";
import { radioGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ RadioGroupItemTextProps {}
defineProps<Props>();

const styles = radioGroupVariants();
</script>

<template>
  <ArkRadioGroupItemText
    v-bind="{ ...$attrs, class: styles.itemText({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRadioGroupItemText>
</template>
