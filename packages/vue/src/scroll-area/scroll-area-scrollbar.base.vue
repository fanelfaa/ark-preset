<script setup lang="ts">
import type { PropType } from "vue";
import { ScrollAreaScrollbar as ArkScrollAreaScrollbar } from "@ark-ui/vue/scroll-area";
import type { ClassValue } from "tailwind-variants";
import { scrollAreaVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  orientation: {
    type: String as PropType<"vertical" | "horizontal">,
    default: undefined,
  },
});

const styles = scrollAreaVariants();
</script>

<template>
  <ArkScrollAreaScrollbar
    :orientation="orientation"
    v-bind="{
      ...$attrs,
      class: styles.scrollbar({ orientation, class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkScrollAreaScrollbar>
</template>
