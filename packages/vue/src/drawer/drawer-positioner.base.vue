<script setup lang="ts">
import {
  DrawerPositioner as ArkDrawerPositioner,
  type DrawerPositionerProps,
} from "@ark-ui/vue/drawer";
import type { ClassValue } from "tailwind-variants";
import { drawerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DrawerPositionerProps {}
defineProps<Props>();

const styles = drawerVariants();
</script>

<template>
  <ArkDrawerPositioner
    v-bind="{
      ...$attrs,
      class: styles.positioner({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDrawerPositioner>
</template>
