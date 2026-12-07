<script setup lang="ts">
import {
  SelectClearTrigger as ArkSelectClearTrigger,
  type SelectClearTriggerProps,
} from "@ark-ui/vue/select";
import type { ClassValue } from "tailwind-variants";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SelectClearTriggerProps {}
defineProps<Props>();

const styles = selectVariants();
</script>

<template>
  <ArkSelectClearTrigger
    v-bind="{ ...$attrs, class: styles.clearTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectClearTrigger>
</template>
