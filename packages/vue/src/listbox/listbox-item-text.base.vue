<script setup lang="ts">
import {
  ListboxItemText as ArkListboxItemText,
  type ListboxItemTextProps,
} from "@ark-ui/vue/listbox";
import type { ClassValue } from "tailwind-variants";
import { listboxVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ListboxItemTextProps {}
defineProps<Props>();

const styles = listboxVariants();
</script>

<template>
  <ArkListboxItemText
    v-bind="{ ...$attrs, class: styles.itemText({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkListboxItemText>
</template>
