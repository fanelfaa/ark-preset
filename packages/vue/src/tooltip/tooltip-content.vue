<script setup lang="ts">
import { TooltipBase } from "./tooltip.base";

defineOptions({ inheritAttrs: false });

/** When true, renders an arrow pointing to the trigger element */
defineProps({ useArrow: { type: Boolean, default: false } });
</script>

<template>
  <TooltipBase.Positioner>
    <TooltipBase.Content v-bind="$attrs">
      <TooltipBase.Arrow v-if="useArrow">
        <TooltipBase.ArrowTip />
      </TooltipBase.Arrow>
      <slot />
    </TooltipBase.Content>
  </TooltipBase.Positioner>
</template>
