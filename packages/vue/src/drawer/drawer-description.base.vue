<script setup lang="ts">
import {
  DrawerDescription as ArkDrawerDescription,
  type DrawerDescriptionProps,
} from "@ark-ui/vue/drawer";
import type { ClassValue } from "tailwind-variants";
import { drawerVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ DrawerDescriptionProps {}
defineProps<Props>();

const styles = drawerVariants();
</script>

<template>
  <ArkDrawerDescription
    v-bind="{
      ...$attrs,
      class: styles.description({ class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkDrawerDescription>
</template>
