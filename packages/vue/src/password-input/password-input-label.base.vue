<script setup lang="ts">
import { PasswordInputLabel as ArkPasswordInputLabel } from "@ark-ui/vue/password-input";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ error?: boolean }>();
</script>

<template>
  <ArkPasswordInputLabel
    v-bind="{ ...$attrs, class: labelVariants({ error, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPasswordInputLabel>
</template>
