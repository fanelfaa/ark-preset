<script setup lang="ts">
import { PasswordInputBase } from "./password-input.base";
import PasswordInputControl from "./password-input-control.vue";

defineOptions({ inheritAttrs: false });

defineProps<{
  label?: string;
  error?: boolean;
}>();

// Attributes that belong on the native input; everything else goes to the root.
const inputKeys = new Set([
  "placeholder",
  "type",
  "form",
  "value",
  "onInput",
  "onChange",
  "onBlur",
]);

function split(attrs: Record<string, unknown>, input: boolean) {
  return Object.fromEntries(Object.entries(attrs).filter(([key]) => inputKeys.has(key) === input));
}
</script>

<template>
  <PasswordInputBase.Root v-bind="split($attrs, false)">
    <PasswordInputBase.Label v-if="label" :error="error">{{ label }}</PasswordInputBase.Label>
    <PasswordInputControl v-bind="split($attrs, true)" />
  </PasswordInputBase.Root>
</template>
