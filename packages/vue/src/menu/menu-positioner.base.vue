<script setup lang="ts">
import { MenuPositioner as ArkMenuPositioner, type MenuPositionerProps } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuPositionerProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuPositioner
    v-bind="{ ...$attrs, class: styles.positioner({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuPositioner>
</template>
