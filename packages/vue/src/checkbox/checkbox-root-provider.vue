<script setup lang="ts">
import type { PropType } from "vue";
import type { CheckboxRootProviderProps } from "@ark-ui/vue/checkbox";
import { CheckboxBase } from "./checkbox.base";
import CheckboxControl from "./checkbox-control.vue";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: Object as PropType<CheckboxRootProviderProps["value"]>, required: true },
});
</script>

<template>
  <CheckboxBase.RootProvider v-bind="$attrs" :value="value">
    <CheckboxControl />
    <slot />
  </CheckboxBase.RootProvider>
</template>
