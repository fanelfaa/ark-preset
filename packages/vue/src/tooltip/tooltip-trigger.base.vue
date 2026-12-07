<script setup lang="ts">
import type { PropType } from "vue";
import { TooltipTrigger as ArkTooltipTrigger } from "@ark-ui/vue/tooltip";
import type { ClassValue } from "tailwind-variants";
import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  variant: { type: String as PropType<ButtonVariants["variant"]>, default: undefined },
  size: { type: String as PropType<ButtonVariants["size"]>, default: undefined },
});
</script>

<template>
  <ArkTooltipTrigger
    v-bind="{
      ...$attrs,
      class: buttonVariants({ variant, size, class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTooltipTrigger>
</template>
