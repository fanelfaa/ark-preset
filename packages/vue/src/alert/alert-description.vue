<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { alertVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = alertVariants();
</script>

<template>
  <ark.div v-bind="{ ...$attrs, class: styles.description({ class: $attrs.class as ClassValue }) }">
    <slot />
  </ark.div>
</template>
