<script setup lang="ts">
import {
  FieldHelperText as ArkFieldHelperText,
  type FieldHelperTextProps,
} from "@ark-ui/vue/field";
import type { ClassValue } from "tailwind-variants";
import { textareaVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ FieldHelperTextProps {}
defineProps<Props>();

const styles = textareaVariants();
</script>

<template>
  <ArkFieldHelperText
    v-bind="{ ...$attrs, class: styles.description({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkFieldHelperText>
</template>
