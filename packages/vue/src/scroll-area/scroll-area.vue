<script setup lang="ts">
import type { PropType } from "vue";
import { ScrollAreaBase } from "./scroll-area.base";

defineOptions({ inheritAttrs: false });

defineProps({
  orientation: {
    type: String as PropType<"vertical" | "horizontal" | "both">,
    default: "vertical",
  },
});
</script>

<template>
  <ScrollAreaBase.Root v-bind="$attrs">
    <ScrollAreaBase.Viewport>
      <ScrollAreaBase.Content><slot /></ScrollAreaBase.Content>
    </ScrollAreaBase.Viewport>
    <ScrollAreaBase.Scrollbar
      v-if="orientation === 'vertical' || orientation === 'both'"
      orientation="vertical"
    >
      <ScrollAreaBase.Thumb />
    </ScrollAreaBase.Scrollbar>
    <ScrollAreaBase.Scrollbar
      v-if="orientation === 'horizontal' || orientation === 'both'"
      orientation="horizontal"
    >
      <ScrollAreaBase.Thumb />
    </ScrollAreaBase.Scrollbar>
    <ScrollAreaBase.Corner />
  </ScrollAreaBase.Root>
</template>
