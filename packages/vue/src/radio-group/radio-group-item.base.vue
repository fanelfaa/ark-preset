<script setup lang="ts">
import { RadioGroupItem as ArkRadioGroupItem } from "@ark-ui/vue/radio-group";
import type { ClassValue } from "tailwind-variants";
import { radioGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ value: string }>();

const styles = radioGroupVariants();
</script>

<template>
  <ArkRadioGroupItem
    :value="value"
    v-bind="{ ...$attrs, class: styles.item({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRadioGroupItem>
</template>
