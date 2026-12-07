<script setup lang="ts">
import type { PropType } from "vue";
import { ToastRoot as ArkToastRoot } from "@ark-ui/vue/toast";
import type { ClassValue } from "tailwind-variants";
import { toastVariants, type ToastVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  variant: { type: String as PropType<ToastVariants["variant"]>, default: undefined },
});

const styles = toastVariants;
</script>

<template>
  <ArkToastRoot
    v-bind="{ ...$attrs, class: styles({ variant }).root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkToastRoot>
</template>
