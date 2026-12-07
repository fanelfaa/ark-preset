<script setup lang="ts">
import { PopoverContent as ArkPopoverContent, type PopoverContentProps } from "@ark-ui/vue/popover";
import type { ClassValue } from "tailwind-variants";
import { popoverVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PopoverContentProps {}
defineProps<Props>();

const styles = popoverVariants();
</script>

<template>
  <ArkPopoverContent
    v-bind="{
      ...$attrs,
      class: styles.content({ class: $attrs.class as ClassValue }),
      style: [{ '--arrow-size': '10px' }, $attrs.style],
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPopoverContent>
</template>
