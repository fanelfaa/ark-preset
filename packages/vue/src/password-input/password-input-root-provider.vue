<script setup lang="ts">
import type { PropType } from "vue";
import type { PasswordInputRootProviderProps } from "@ark-ui/vue/password-input";
import { PasswordInputBase } from "./password-input.base";
import PasswordInputControl from "./password-input-control.vue";

defineProps({
  value: {
    type: Object as PropType<PasswordInputRootProviderProps["value"]>,
    required: true,
  },
  label: { type: String, default: undefined },
  error: { type: Boolean, default: false },
  placeholder: { type: String, default: undefined },
});
</script>

<template>
  <PasswordInputBase.RootProvider :value="value">
    <PasswordInputBase.Label v-if="label" :error="error">{{ label }}</PasswordInputBase.Label>
    <PasswordInputControl :placeholder="placeholder" />
  </PasswordInputBase.RootProvider>
</template>
