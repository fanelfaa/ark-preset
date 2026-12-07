<script setup lang="ts">
import {
  PopoverDescription as ArkPopoverDescription,
  type PopoverDescriptionProps,
} from "@ark-ui/vue/popover";
import type { ClassValue } from "tailwind-variants";
import { popoverVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ PopoverDescriptionProps {}
defineProps<Props>();

const styles = popoverVariants();
</script>

<template>
  <ArkPopoverDescription
    v-bind="{
      ...$attrs,
      class: styles.description({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkPopoverDescription>
</template>
