<script setup lang="ts">
import { DialogContent as ArkDialogContent, type DialogContentProps } from "@ark-ui/vue/dialog";
import type { ClassValue } from "tailwind-variants";
import { alertDialogVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DialogContentProps {}
defineProps<Props>();

const styles = alertDialogVariants();
</script>

<template>
  <ArkDialogContent
    v-bind="{
      ...$attrs,
      class: styles.content({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDialogContent>
</template>
