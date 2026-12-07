<script setup lang="ts">
import {
  PasswordInputVisibilityTrigger as ArkPasswordInputVisibilityTrigger,
  type PasswordInputVisibilityTriggerProps,
} from "@ark-ui/vue/password-input";
import type { ClassValue } from "tailwind-variants";
import { passwordInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PasswordInputVisibilityTriggerProps {}
defineProps<Props>();

const styles = passwordInputVariants();
</script>

<template>
  <ArkPasswordInputVisibilityTrigger
    v-bind="{ ...$attrs, class: styles.visibilityTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPasswordInputVisibilityTrigger>
</template>
