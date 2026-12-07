<script setup lang="ts">
import {
  ListboxItemIndicator as ArkListboxItemIndicator,
  type ListboxItemIndicatorProps,
} from "@ark-ui/vue/listbox";
import type { ClassValue } from "tailwind-variants";
import { listboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ListboxItemIndicatorProps {}
defineProps<Props>();

const styles = listboxVariants();
</script>

<template>
  <ArkListboxItemIndicator
    v-bind="{ ...$attrs, class: styles.itemIndicator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkListboxItemIndicator>
</template>
