<script setup lang="ts">
import type { PropType } from "vue";
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  variant: { type: String as PropType<ButtonVariants["variant"]>, default: undefined },
  size: { type: String as PropType<ButtonVariants["size"]>, default: undefined },
  emphasis: { type: Boolean as PropType<ButtonVariants["emphasis"]>, default: undefined },
});
</script>

<template>
  <ark.button
    v-bind="{
      ...$attrs,
      class: buttonVariants({ variant, size, emphasis, class: $attrs.class as ClassValue }),
    }"
  >
    <slot />
  </ark.button>
</template>
