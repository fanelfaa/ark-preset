<script setup lang="ts">
import { DrawerTitle as ArkDrawerTitle, type DrawerTitleProps } from "@ark-ui/vue/drawer";
import type { ClassValue } from "tailwind-variants";
import { drawerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DrawerTitleProps {}
defineProps<Props>();

const styles = drawerVariants();
</script>

<template>
  <ArkDrawerTitle
    v-bind="{
      ...$attrs,
      class: styles.title({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDrawerTitle>
</template>
