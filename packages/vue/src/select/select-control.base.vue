<script setup lang="ts">
import { SelectControl as ArkSelectControl, type SelectControlProps } from "@ark-ui/vue/select";
import type { ClassValue } from "tailwind-variants";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SelectControlProps {}
defineProps<Props>();

const styles = selectVariants();
</script>

<template>
  <ArkSelectControl
    v-bind="{ ...$attrs, class: styles.control({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectControl>
</template>
