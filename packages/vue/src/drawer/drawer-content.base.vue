<script setup lang="ts">
import { DrawerContent as ArkDrawerContent, type DrawerContentProps } from "@ark-ui/vue/drawer";
import type { ClassValue } from "tailwind-variants";
import { drawerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DrawerContentProps {}
defineProps<Props>();

const styles = drawerVariants();
</script>

<template>
  <ArkDrawerContent
    v-bind="{
      ...$attrs,
      class: styles.content({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDrawerContent>
</template>
