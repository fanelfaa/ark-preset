<script setup lang="ts">
import { SwitchRoot as ArkSwitchRoot, type SwitchRootProps } from "@ark-ui/vue/switch";
import type { ClassValue } from "tailwind-variants";
import { switchVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SwitchRootProps {}
defineProps<Props>();

const styles = switchVariants();
</script>

<template>
  <ArkSwitchRoot v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }">
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSwitchRoot>
</template>
