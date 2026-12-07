<script setup lang="ts">
import {
  DialogCloseTrigger as ArkDialogCloseTrigger,
  type DialogCloseTriggerProps,
} from "@ark-ui/vue/dialog";
import type { ClassValue } from "tailwind-variants";
import { dialogVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DialogCloseTriggerProps {}
defineProps<Props>();

const styles = dialogVariants();
</script>

<template>
  <ArkDialogCloseTrigger
    v-bind="{ ...$attrs, class: styles.closeTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDialogCloseTrigger>
</template>
