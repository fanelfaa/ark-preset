<script setup lang="ts">
import { SelectContent as ArkSelectContent, type SelectContentProps } from "@ark-ui/vue/select";
import type { ClassValue } from "tailwind-variants";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SelectContentProps {}
defineProps<Props>();

const styles = selectVariants();
</script>

<template>
  <ArkSelectContent
    v-bind="{ ...$attrs, class: styles.content({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectContent>
</template>
