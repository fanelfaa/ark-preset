<script setup lang="ts">
import { MenuItem as ArkMenuItem } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ value: string }>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuItem
    :value="value"
    v-bind="{ ...$attrs, class: styles.item({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuItem>
</template>
