<script setup lang="ts">
import { SwitchControl as ArkSwitchControl, type SwitchControlProps } from "@ark-ui/vue/switch";
import type { ClassValue } from "tailwind-variants";
import { switchVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SwitchControlProps {}
defineProps<Props>();

const styles = switchVariants();
</script>

<template>
  <ArkSwitchControl
    v-bind="{ ...$attrs, class: styles.control({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSwitchControl>
</template>
