<script setup lang="ts">
import { MenuContent as ArkMenuContent, type MenuContentProps } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuContentProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuContent
    v-bind="{ ...$attrs, class: styles.content({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuContent>
</template>
