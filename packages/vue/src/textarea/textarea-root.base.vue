<script setup lang="ts">
import { FieldRoot as ArkFieldRoot, type FieldRootProps } from "@ark-ui/vue/field";
import type { ClassValue } from "tailwind-variants";
import { textareaVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ FieldRootProps {}
defineProps<Props>();

const styles = textareaVariants();
</script>

<template>
  <ArkFieldRoot v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }">
    <template v-if="$slots.default" #default><slot /></template>
  </ArkFieldRoot>
</template>
