<script setup lang="ts">
import {
  SelectItemIndicator as ArkSelectItemIndicator,
  type SelectItemIndicatorProps,
} from "@ark-ui/vue/select";
import type { ClassValue } from "tailwind-variants";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SelectItemIndicatorProps {}
defineProps<Props>();

const styles = selectVariants();
</script>

<template>
  <ArkSelectItemIndicator
    v-bind="{ ...$attrs, class: styles.itemIndicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectItemIndicator>
</template>
