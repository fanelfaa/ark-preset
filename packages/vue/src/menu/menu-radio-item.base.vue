<script setup lang="ts">
import { MenuRadioItem as ArkMenuRadioItem } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps<{ value: string }>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuRadioItem
    :value="value"
    v-bind="{ ...$attrs, class: styles.radioItem({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuRadioItem>
</template>
