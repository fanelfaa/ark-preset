<script setup lang="ts">
import type { PropType } from "vue";
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { badgeVariants, type BadgeVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  variant: { type: String as PropType<BadgeVariants["variant"]>, default: undefined },
});
</script>

<template>
  <ark.span
    v-bind="{ ...$attrs, class: badgeVariants({ variant, class: $attrs.class as ClassValue }) }"
  >
    <slot />
  </ark.span>
</template>
