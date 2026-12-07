<script setup lang="ts">
import {
  MenuContextTrigger as ArkMenuContextTrigger,
  type MenuContextTriggerProps,
} from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { menuVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MenuContextTriggerProps {}
defineProps<Props>();

const styles = menuVariants();
</script>

<template>
  <ArkMenuContextTrigger
    v-bind="{ ...$attrs, class: styles.contextTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuContextTrigger>
</template>
