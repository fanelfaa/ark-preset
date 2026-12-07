<script setup lang="ts">
import {
  ToastDescription as ArkToastDescription,
  type ToastDescriptionProps,
} from "@ark-ui/vue/toast";
import type { ClassValue } from "tailwind-variants";
import { toastVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ToastDescriptionProps {}
defineProps<Props>();

const styles = toastVariants();
</script>

<template>
  <ArkToastDescription
    v-bind="{
      ...$attrs,
      class: styles.description({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkToastDescription>
</template>
