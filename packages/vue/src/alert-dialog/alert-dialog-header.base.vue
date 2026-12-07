<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { alertDialogVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = alertDialogVariants();
</script>

<template>
  <div v-bind="{ ...$attrs, class: styles.header({ class: $attrs.class as ClassValue }) }">
    <slot />
  </div>
</template>
