<script setup lang="ts">
import { DialogBackdrop as ArkDialogBackdrop, type DialogBackdropProps } from "@ark-ui/vue/dialog";
import type { ClassValue } from "tailwind-variants";
import { alertDialogVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DialogBackdropProps {}
defineProps<Props>();

const styles = alertDialogVariants();
</script>

<template>
  <ArkDialogBackdrop
    v-bind="{
      ...$attrs,
      class: styles.backdrop({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDialogBackdrop>
</template>
