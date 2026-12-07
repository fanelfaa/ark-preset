<script setup lang="ts">
import {
  DrawerGrabberIndicator as ArkDrawerGrabberIndicator,
  type DrawerGrabberIndicatorProps,
} from "@ark-ui/vue/drawer";
import type { ClassValue } from "tailwind-variants";
import { drawerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DrawerGrabberIndicatorProps {}
defineProps<Props>();

const styles = drawerVariants();
</script>

<template>
  <ArkDrawerGrabberIndicator
    v-bind="{
      ...$attrs,
      class: styles.grabberIndicator({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDrawerGrabberIndicator>
</template>
