<script setup lang="ts">
import type { PropType } from "vue";
import {
  SwitchRootProvider as ArkSwitchRootProvider,
  type SwitchRootProviderProps,
} from "@ark-ui/vue/switch";
import type { ClassValue } from "tailwind-variants";
import { switchVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: Object as PropType<SwitchRootProviderProps["value"]>, required: true },
});

const styles = switchVariants();
</script>

<template>
  <ArkSwitchRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSwitchRootProvider>
</template>
