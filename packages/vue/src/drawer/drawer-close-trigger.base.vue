<script setup lang="ts">
import {
  DrawerCloseTrigger as ArkDrawerCloseTrigger,
  type DrawerCloseTriggerProps,
} from "@ark-ui/vue/drawer";
import type { ClassValue } from "tailwind-variants";
import { drawerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DrawerCloseTriggerProps {}
defineProps<Props>();

const styles = drawerVariants();
</script>

<template>
  <ArkDrawerCloseTrigger
    v-bind="{
      ...$attrs,
      class: styles.closeTrigger({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDrawerCloseTrigger>
</template>
