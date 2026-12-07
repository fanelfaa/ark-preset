<script setup lang="ts">
import type { PropType } from "vue";
import {
  ToggleGroupRootProvider as ArkToggleGroupRootProvider,
  type ToggleGroupRootProviderProps,
} from "@ark-ui/vue/toggle-group";
import type { ClassValue } from "tailwind-variants";
import { toggleGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: Object as PropType<ToggleGroupRootProviderProps["value"]>, required: true },
});

const styles = toggleGroupVariants();
</script>

<template>
  <ArkToggleGroupRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkToggleGroupRootProvider>
</template>
