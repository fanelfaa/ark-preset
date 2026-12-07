<script setup lang="ts">
import { ToastTitle as ArkToastTitle, type ToastTitleProps } from "@ark-ui/vue/toast";
import type { ClassValue } from "tailwind-variants";
import { toastVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ToastTitleProps {}
defineProps<Props>();

const styles = toastVariants();
</script>

<template>
  <ArkToastTitle
    v-bind="{
      ...$attrs,
      class: styles.title({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkToastTitle>
</template>
