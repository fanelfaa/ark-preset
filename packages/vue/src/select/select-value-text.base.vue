<script setup lang="ts">
import {
  SelectValueText as ArkSelectValueText,
  type SelectValueTextProps,
} from "@ark-ui/vue/select";
import type { ClassValue } from "tailwind-variants";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SelectValueTextProps {}
defineProps<Props>();

const styles = selectVariants();
</script>

<template>
  <ArkSelectValueText
    v-bind="{ ...$attrs, class: styles.valueText({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectValueText>
</template>
