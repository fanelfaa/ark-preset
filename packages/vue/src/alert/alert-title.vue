<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { alertVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = alertVariants();
</script>

<template>
  <ark.h5 v-bind="{ ...$attrs, class: styles.title({ class: $attrs.class as ClassValue }) }">
    <slot />
  </ark.h5>
</template>
