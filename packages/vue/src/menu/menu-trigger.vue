<script setup lang="ts">
import type { PropType } from "vue";
import type { ButtonVariants } from "@ark-preset/core";
import { MenuBase } from "./menu.base";

defineOptions({ inheritAttrs: false });

defineProps({
  variant: { type: String as PropType<ButtonVariants["variant"]>, default: undefined },
  size: { type: String as PropType<ButtonVariants["size"]>, default: undefined },
  hideIndicator: { type: Boolean, default: false },
});
</script>

<template>
  <MenuBase.Trigger v-bind="$attrs" :variant="variant || 'outline'" :size="size">
    <slot />
    <MenuBase.Indicator v-if="!hideIndicator">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-4"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </MenuBase.Indicator>
  </MenuBase.Trigger>
</template>
