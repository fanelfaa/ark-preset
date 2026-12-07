<script setup lang="ts">
import { MenuSeparator as ArkMenuSeparator, type MenuSeparatorProps } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuSeparatorProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuSeparator
    v-bind="{ ...$attrs, class: styles.separator({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuSeparator>
</template>
