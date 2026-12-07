<script setup lang="ts">
import {
  DialogPositioner as ArkDialogPositioner,
  type DialogPositionerProps,
} from "@ark-ui/vue/dialog";
import type { ClassValue } from "tailwind-variants";
import { dialogVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DialogPositionerProps {}
defineProps<Props>();

const styles = dialogVariants();
</script>

<template>
  <ArkDialogPositioner
    v-bind="{ ...$attrs, class: styles.positioner({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDialogPositioner>
</template>
