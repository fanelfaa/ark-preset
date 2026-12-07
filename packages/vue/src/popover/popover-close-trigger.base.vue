<script setup lang="ts">
import {
  PopoverCloseTrigger as ArkPopoverCloseTrigger,
  type PopoverCloseTriggerProps,
} from "@ark-ui/vue/popover";
import type { ClassValue } from "tailwind-variants";
import { popoverVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PopoverCloseTriggerProps {}
defineProps<Props>();

const styles = popoverVariants();
</script>

<template>
  <ArkPopoverCloseTrigger
    v-bind="{
      ...$attrs,
      class: styles.closeTrigger({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPopoverCloseTrigger>
</template>
