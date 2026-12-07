<script setup lang="ts">
import { TabsBase } from "./tabs.base";

defineOptions({ inheritAttrs: false });
</script>

<template>
  <TabsBase.List v-bind="$attrs">
    <TabsBase.Indicator />
    <slot />
  </TabsBase.List>
</template>
