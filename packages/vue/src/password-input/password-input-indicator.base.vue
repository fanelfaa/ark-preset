<script setup lang="ts">
import {
  PasswordInputIndicator as ArkPasswordInputIndicator,
  type PasswordInputIndicatorProps,
} from "@ark-ui/vue/password-input";
import type { ClassValue } from "tailwind-variants";
import { passwordInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PasswordInputIndicatorProps {}
defineProps<Props>();

const styles = passwordInputVariants();
</script>

<template>
  <ArkPasswordInputIndicator
    v-bind="{ ...$attrs, class: styles.indicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
    <template v-if="$slots.fallback" #fallback="slotProps">
      <slot name="fallback" v-bind="slotProps" />
    </template>
  </ArkPasswordInputIndicator>
</template>
