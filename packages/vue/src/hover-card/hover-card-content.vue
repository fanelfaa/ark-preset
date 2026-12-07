<script setup lang="ts">
import { HoverCardBase } from "./hover-card.base";

defineOptions({ inheritAttrs: false });

/** When true, renders an arrow pointing to the trigger element */
defineProps({ useArrow: { type: Boolean, default: false } });
</script>

<template>
  <HoverCardBase.Positioner>
    <HoverCardBase.Content v-bind="$attrs">
      <HoverCardBase.Arrow v-if="useArrow">
        <HoverCardBase.ArrowTip />
      </HoverCardBase.Arrow>
      <slot />
    </HoverCardBase.Content>
  </HoverCardBase.Positioner>
</template>
