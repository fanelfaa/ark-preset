<script setup lang="ts">
import {
  ProgressValueText as ArkProgressValueText,
  type ProgressValueTextProps,
} from "@ark-ui/vue/progress";
import type { ClassValue } from "tailwind-variants";
import { progressVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ProgressValueTextProps {}
defineProps<Props>();

const styles = progressVariants();
</script>

<template>
  <ArkProgressValueText
    v-bind="{ ...$attrs, class: styles.valueText({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkProgressValueText>
</template>
