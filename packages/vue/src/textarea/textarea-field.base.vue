<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { FieldTextarea as ArkFieldTextarea } from "@ark-ui/vue/field";
import { textareaVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ error?: boolean }>();

const styles = textareaVariants();
</script>

<template>
  <ArkFieldTextarea
    v-bind="{ ...$attrs, class: styles.textarea({ error, class: $attrs.class as ClassValue }) }"
  />
</template>
