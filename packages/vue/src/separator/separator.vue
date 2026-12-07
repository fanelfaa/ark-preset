<script setup lang="ts">
import type { PropType } from "vue";
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { separatorVariants, type SeparatorVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  orientation: { type: String as PropType<SeparatorVariants["orientation"]>, default: undefined },
});
</script>

<template>
  <ark.div
    role="separator"
    :aria-orientation="orientation ?? 'horizontal'"
    v-bind="{
      ...$attrs,
      class: separatorVariants({ orientation, class: $attrs.class as ClassValue }),
    }"
  >
    <slot />
  </ark.div>
</template>
