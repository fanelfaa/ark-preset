<script setup lang="ts">
import { SwitchBase } from "./switch.base";
import SwitchControl from "./switch-control.vue";

defineOptions({ inheritAttrs: false });
</script>

<template>
  <SwitchBase.Root v-bind="$attrs">
    <SwitchControl />
    <slot />
  </SwitchBase.Root>
</template>
