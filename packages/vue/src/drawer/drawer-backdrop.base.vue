<script setup lang="ts">
import { DrawerBackdrop as ArkDrawerBackdrop, type DrawerBackdropProps } from "@ark-ui/vue/drawer";
import type { ClassValue } from "tailwind-variants";
import { drawerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DrawerBackdropProps {}
defineProps<Props>();

const styles = drawerVariants();
</script>

<template>
  <ArkDrawerBackdrop
    v-bind="{
      ...$attrs,
      class: styles.backdrop({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDrawerBackdrop>
</template>
