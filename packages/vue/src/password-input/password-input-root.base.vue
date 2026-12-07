<script setup lang="ts">
import {
  PasswordInputRoot as ArkPasswordInputRoot,
  type PasswordInputRootProps,
} from "@ark-ui/vue/password-input";
import type { ClassValue } from "tailwind-variants";
import { passwordInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PasswordInputRootProps {}
defineProps<Props>();

const styles = passwordInputVariants();
</script>

<template>
  <ArkPasswordInputRoot
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPasswordInputRoot>
</template>
