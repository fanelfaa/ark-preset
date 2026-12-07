<script setup lang="ts">
import {
  ToastActionTrigger as ArkToastActionTrigger,
  type ToastActionTriggerProps,
} from "@ark-ui/vue/toast";
import type { ClassValue } from "tailwind-variants";
import { toastVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ToastActionTriggerProps {}
defineProps<Props>();

const styles = toastVariants();
</script>

<template>
  <ArkToastActionTrigger
    v-bind="{
      ...$attrs,
      class: styles.actionTrigger({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkToastActionTrigger>
</template>
