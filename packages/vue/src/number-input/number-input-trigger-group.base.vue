<script setup lang="ts">
import { ark } from "@ark-ui/vue/factory";
import type { ClassValue } from "tailwind-variants";
import { numberInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = numberInputVariants();
</script>

<template>
  <ark.div
    v-bind="{ ...$attrs, class: styles.triggerGroup({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ark.div>
</template>
