<script setup lang="ts">
import { InputBase } from "./input.base";

defineOptions({ inheritAttrs: false });

defineProps<{
  label?: string;
  description?: string;
  error?: string;
}>();
</script>

<template>
  <InputBase.Root :class="$attrs.class" :invalid="!!error">
    <InputBase.Label v-if="label">{{ label }}</InputBase.Label>
    <InputBase.Field v-bind="{ ...$attrs, class: undefined }" :error="!!error" />
    <InputBase.Description v-if="description && !error">{{ description }}</InputBase.Description>
    <InputBase.ErrorText v-if="error">{{ error }}</InputBase.ErrorText>
  </InputBase.Root>
</template>
