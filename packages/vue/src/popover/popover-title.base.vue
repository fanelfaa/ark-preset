<script setup lang="ts">
import { PopoverTitle as ArkPopoverTitle, type PopoverTitleProps } from "@ark-ui/vue/popover";
import type { ClassValue } from "tailwind-variants";
import { popoverVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PopoverTitleProps {}
defineProps<Props>();

const styles = popoverVariants();
</script>

<template>
  <ArkPopoverTitle
    v-bind="{
      ...$attrs,
      class: styles.title({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPopoverTitle>
</template>
