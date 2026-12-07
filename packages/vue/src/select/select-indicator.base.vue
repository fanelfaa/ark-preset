<script setup lang="ts">
import {
  SelectIndicator as ArkSelectIndicator,
  type SelectIndicatorProps,
} from "@ark-ui/vue/select";
import type { ClassValue } from "tailwind-variants";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SelectIndicatorProps {}
defineProps<Props>();

const styles = selectVariants();
</script>

<template>
  <ArkSelectIndicator
    v-bind="{ ...$attrs, class: styles.indicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectIndicator>
</template>
