<script setup lang="ts">
import {
  PasswordInputInput as ArkPasswordInputInput,
  type PasswordInputInputProps,
} from "@ark-ui/vue/password-input";
import type { ClassValue } from "tailwind-variants";
import { passwordInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PasswordInputInputProps {}
defineProps<Props>();

const styles = passwordInputVariants();
</script>

<template>
  <ArkPasswordInputInput
    v-bind="{ ...$attrs, class: styles.input({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPasswordInputInput>
</template>
