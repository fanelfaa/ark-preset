<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { FieldInput as ArkFieldInput } from "@ark-ui/vue/field";
import { inputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ error?: boolean }>();

const styles = inputVariants();
</script>

<template>
  <ArkFieldInput
    v-bind="{ ...$attrs, class: styles.input({ error, class: $attrs.class as ClassValue }) }"
  />
</template>
