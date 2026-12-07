<script setup lang="ts">
import {
  PopoverArrow as ArkPopoverArrow,
  PopoverArrowTip as ArkPopoverArrowTip,
  type PopoverArrowProps,
} from "@ark-ui/vue/popover";
import type { ClassValue } from "tailwind-variants";
import { popoverVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PopoverArrowProps {}
defineProps<Props>();

const styles = popoverVariants();
</script>

<template>
  <ArkPopoverArrow
    v-bind="{ ...$attrs, class: styles.arrow({ class: $attrs.class as ClassValue }) }"
  >
    <template #default>
      <slot><ArkPopoverArrowTip :class="styles.arrowTip()" /></slot>
    </template>
  </ArkPopoverArrow>
</template>
