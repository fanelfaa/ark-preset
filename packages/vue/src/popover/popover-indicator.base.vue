<script setup lang="ts">
import {
  PopoverIndicator as ArkPopoverIndicator,
  type PopoverIndicatorProps,
} from "@ark-ui/vue/popover";
import type { ClassValue } from "tailwind-variants";
import { popoverVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PopoverIndicatorProps {}
defineProps<Props>();

const styles = popoverVariants();
</script>

<template>
  <ArkPopoverIndicator
    v-bind="{
      ...$attrs,
      class: styles.indicator({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPopoverIndicator>
</template>
