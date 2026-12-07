<script setup lang="ts">
import type { PropType } from "vue";
import {
  ProgressRootProvider as ArkProgressRootProvider,
  type ProgressRootProviderProps,
} from "@ark-ui/vue/progress";
import type { ClassValue } from "tailwind-variants";
import { progressVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: {
    type: Object as PropType<ProgressRootProviderProps["value"]>,
    required: true,
  },
});

const styles = progressVariants();
</script>

<template>
  <ArkProgressRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkProgressRootProvider>
</template>
