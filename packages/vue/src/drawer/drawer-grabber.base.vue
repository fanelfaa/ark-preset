<script setup lang="ts">
import { DrawerGrabber as ArkDrawerGrabber, type DrawerGrabberProps } from "@ark-ui/vue/drawer";
import type { ClassValue } from "tailwind-variants";
import { drawerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DrawerGrabberProps {}
defineProps<Props>();

const styles = drawerVariants();
</script>

<template>
  <ArkDrawerGrabber
    v-bind="{
      ...$attrs,
      class: styles.grabber({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDrawerGrabber>
</template>
