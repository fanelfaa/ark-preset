<script setup lang="ts">
import {
  ToastCloseTrigger as ArkToastCloseTrigger,
  type ToastCloseTriggerProps,
} from "@ark-ui/vue/toast";
import type { ClassValue } from "tailwind-variants";
import { toastVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ToastCloseTriggerProps {}
defineProps<Props>();

const styles = toastVariants();
</script>

<template>
  <ArkToastCloseTrigger
    v-bind="{
      ...$attrs,
      class: styles.closeTrigger({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkToastCloseTrigger>
</template>
