<script setup lang="ts">
import {
  ToggleGroupRoot as ArkToggleGroupRoot,
  type ToggleGroupRootProps,
} from "@ark-ui/vue/toggle-group";
import type { ClassValue } from "tailwind-variants";
import { toggleGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ToggleGroupRootProps {}
defineProps<Props>();

const styles = toggleGroupVariants();
</script>

<template>
  <ArkToggleGroupRoot
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkToggleGroupRoot>
</template>
