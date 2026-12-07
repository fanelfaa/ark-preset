<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { cardVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = cardVariants();
</script>

<template>
  <ark.h3 v-bind="{ ...$attrs, class: styles.title({ class: $attrs.class as ClassValue }) }">
    <slot />
  </ark.h3>
</template>
