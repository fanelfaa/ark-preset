<script setup lang="ts">
import { ProgressRoot as ArkProgressRoot, type ProgressRootProps } from "@ark-ui/vue/progress";
import type { ClassValue } from "tailwind-variants";
import { progressVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ProgressRootProps {}
defineProps<Props>();

const styles = progressVariants();
</script>

<template>
  <ArkProgressRoot
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkProgressRoot>
</template>
