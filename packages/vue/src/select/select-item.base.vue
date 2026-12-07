<script setup lang="ts">
import { SelectItem as ArkSelectItem } from "@ark-ui/vue/select";
import type { ClassValue } from "tailwind-variants";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ item: unknown }>();

const styles = selectVariants();
</script>

<template>
  <ArkSelectItem
    :item="item"
    v-bind="{ ...$attrs, class: styles.item({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectItem>
</template>
