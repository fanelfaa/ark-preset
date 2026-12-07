<script setup lang="ts">
import type { PropType } from "vue";
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { alertVariants, type AlertVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  variant: { type: String as PropType<AlertVariants["variant"]>, default: undefined },
});
</script>

<template>
  <ark.div
    role="alert"
    v-bind="{
      ...$attrs,
      class: alertVariants({ variant }).root({ class: $attrs.class as ClassValue }),
    }"
  >
    <slot />
  </ark.div>
</template>
