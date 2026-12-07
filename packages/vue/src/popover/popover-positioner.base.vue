<script setup lang="ts">
import {
  PopoverPositioner as ArkPopoverPositioner,
  type PopoverPositionerProps,
} from "@ark-ui/vue/popover";
import type { ClassValue } from "tailwind-variants";
import { popoverVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PopoverPositionerProps {}
defineProps<Props>();

const styles = popoverVariants();
</script>

<template>
  <ArkPopoverPositioner
    v-bind="{
      ...$attrs,
      class: styles.positioner({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPopoverPositioner>
</template>
