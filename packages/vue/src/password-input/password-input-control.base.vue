<script setup lang="ts">
import {
  PasswordInputControl as ArkPasswordInputControl,
  type PasswordInputControlProps,
} from "@ark-ui/vue/password-input";
import type { ClassValue } from "tailwind-variants";
import { passwordInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PasswordInputControlProps {}
defineProps<Props>();

const styles = passwordInputVariants();
</script>

<template>
  <ArkPasswordInputControl
    v-bind="{ ...$attrs, class: styles.control({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPasswordInputControl>
</template>
