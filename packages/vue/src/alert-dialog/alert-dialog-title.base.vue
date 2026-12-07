<script setup lang="ts">
import { DialogTitle as ArkDialogTitle, type DialogTitleProps } from "@ark-ui/vue/dialog";
import type { ClassValue } from "tailwind-variants";
import { alertDialogVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DialogTitleProps {}
defineProps<Props>();

const styles = alertDialogVariants();
</script>

<template>
  <ArkDialogTitle
    v-bind="{
      ...$attrs,
      class: styles.title({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDialogTitle>
</template>
