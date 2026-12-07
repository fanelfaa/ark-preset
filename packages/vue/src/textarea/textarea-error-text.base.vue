<script setup lang="ts">
import { FieldErrorText as ArkFieldErrorText, type FieldErrorTextProps } from "@ark-ui/vue/field";
import type { ClassValue } from "tailwind-variants";
import { textareaVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ FieldErrorTextProps {}
defineProps<Props>();

const styles = textareaVariants();
</script>

<template>
  <ArkFieldErrorText
    v-bind="{ ...$attrs, class: styles.error({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkFieldErrorText>
</template>
