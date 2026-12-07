<script setup lang="ts">
import { TextareaBase } from "./textarea.base";

defineOptions({ inheritAttrs: false });

defineProps<{
  label?: string;
  description?: string;
  error?: string;
}>();
</script>

<template>
  <TextareaBase.Root :class="$attrs.class" :invalid="!!error">
    <TextareaBase.Label v-if="label">{{ label }}</TextareaBase.Label>
    <TextareaBase.Field v-bind="{ ...$attrs, class: undefined }" :error="!!error" />
    <TextareaBase.Description v-if="description && !error">{{
      description
    }}</TextareaBase.Description>
    <TextareaBase.ErrorText v-if="error">{{ error }}</TextareaBase.ErrorText>
  </TextareaBase.Root>
</template>
