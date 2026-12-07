<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { skeletonVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });
</script>

<template>
  <ark.div v-bind="{ ...$attrs, class: skeletonVariants({ class: $attrs.class as ClassValue }) }">
    <slot />
  </ark.div>
</template>
