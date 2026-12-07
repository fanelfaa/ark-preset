<script setup lang="ts">
import { SwitchLabel as ArkSwitchLabel, type SwitchLabelProps } from "@ark-ui/vue/switch";
import type { ClassValue } from "tailwind-variants";
import { labelVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SwitchLabelProps {}
defineProps<Props>();
</script>

<template>
  <ArkSwitchLabel
    v-bind="{ ...$attrs, class: labelVariants({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSwitchLabel>
</template>
