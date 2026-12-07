<script setup lang="ts">
import { MenuCheckboxItem as ArkMenuCheckboxItem } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: String, required: true },
  checked: { type: Boolean, default: false },
});

const styles = menuVariants();
</script>

<template>
  <ArkMenuCheckboxItem
    :value="value"
    :checked="checked"
    v-bind="{ ...$attrs, class: styles.checkboxItem({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuCheckboxItem>
</template>
