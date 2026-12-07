<script setup lang="ts">
import { SelectTrigger as ArkSelectTrigger, type SelectTriggerProps } from "@ark-ui/vue/select";
import type { ClassValue } from "tailwind-variants";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SelectTriggerProps {}
defineProps<Props>();

const styles = selectVariants();
</script>

<template>
  <ArkSelectTrigger
    v-bind="{ ...$attrs, class: styles.trigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectTrigger>
</template>
