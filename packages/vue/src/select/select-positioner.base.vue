<script setup lang="ts">
import {
  SelectPositioner as ArkSelectPositioner,
  type SelectPositionerProps,
} from "@ark-ui/vue/select";
import type { ClassValue } from "tailwind-variants";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SelectPositionerProps {}
defineProps<Props>();

const styles = selectVariants();
</script>

<template>
  <ArkSelectPositioner
    v-bind="{ ...$attrs, class: styles.positioner({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectPositioner>
</template>
