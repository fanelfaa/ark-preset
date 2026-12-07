<script setup lang="ts">
import type { PropType } from "vue";
import type { SwitchRootProviderProps } from "@ark-ui/vue/switch";
import { SwitchBase } from "./switch.base";
import SwitchControl from "./switch-control.vue";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: Object as PropType<SwitchRootProviderProps["value"]>, required: true },
});
</script>

<template>
  <SwitchBase.RootProvider v-bind="$attrs" :value="value">
    <SwitchControl />
    <slot />
  </SwitchBase.RootProvider>
</template>
