<script setup lang="ts">
import type { PropType } from "vue";
import {
  SelectRootProvider as ArkSelectRootProvider,
  type SelectRootProviderProps,
} from "@ark-ui/vue/select";
import type { ClassValue } from "tailwind-variants";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: {
    type: Object as PropType<SelectRootProviderProps<any>["value"]>,
    required: true,
  },
});

const styles = selectVariants();
</script>

<template>
  <ArkSelectRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkSelectRootProvider>
</template>
