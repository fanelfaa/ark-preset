<script setup lang="ts">
import { SwitchThumb as ArkSwitchThumb, type SwitchThumbProps } from "@ark-ui/vue/switch";
import type { ClassValue } from "tailwind-variants";
import { switchVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SwitchThumbProps {}
defineProps<Props>();

const styles = switchVariants();
</script>

<template>
  <ArkSwitchThumb
    v-bind="{ ...$attrs, class: styles.thumb({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSwitchThumb>
</template>
