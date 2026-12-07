<script setup lang="ts">
import { MenuBase } from "./menu.base";

defineOptions({ inheritAttrs: false });
</script>

<template>
  <MenuBase.Positioner>
    <MenuBase.Content v-bind="$attrs">
      <MenuBase.Arrow />
      <slot />
    </MenuBase.Content>
  </MenuBase.Positioner>
</template>
