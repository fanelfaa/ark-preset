<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { dialogVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = dialogVariants();
</script>

<template>
  <div v-bind="{ ...$attrs, class: styles.header({ class: $attrs.class as ClassValue }) }">
    <slot />
  </div>
</template>
