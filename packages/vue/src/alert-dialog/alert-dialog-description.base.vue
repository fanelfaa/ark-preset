<script setup lang="ts">
import {
  DialogDescription as ArkDialogDescription,
  type DialogDescriptionProps,
} from "@ark-ui/vue/dialog";
import type { ClassValue } from "tailwind-variants";
import { alertDialogVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DialogDescriptionProps {}
defineProps<Props>();

const styles = alertDialogVariants();
</script>

<template>
  <ArkDialogDescription
    v-bind="{
      ...$attrs,
      class: styles.description({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDialogDescription>
</template>
