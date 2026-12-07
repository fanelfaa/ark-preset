<script setup lang="ts">
import type { PropType } from "vue";
import { MenuTrigger as ArkMenuTrigger } from "@ark-ui/vue/menu";
import type { ClassValue } from "tailwind-variants";
import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

// Ark's own props are forwarded via $attrs; only the button variants are declared here.
defineProps({
  variant: { type: String as PropType<ButtonVariants["variant"]>, default: undefined },
  size: { type: String as PropType<ButtonVariants["size"]>, default: undefined },
});
</script>

<template>
  <ArkMenuTrigger
    v-bind="{
      ...$attrs,
      class: buttonVariants({ variant, size, class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkMenuTrigger>
</template>
