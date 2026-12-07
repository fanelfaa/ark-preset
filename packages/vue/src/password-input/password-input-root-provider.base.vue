<script setup lang="ts">
import type { PropType } from "vue";
import {
  PasswordInputRootProvider as ArkPasswordInputRootProvider,
  type PasswordInputRootProviderProps,
} from "@ark-ui/vue/password-input";
import type { ClassValue } from "tailwind-variants";
import { passwordInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: {
    type: Object as PropType<PasswordInputRootProviderProps["value"]>,
    required: true,
  },
});

const styles = passwordInputVariants();
</script>

<template>
  <ArkPasswordInputRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPasswordInputRootProvider>
</template>
