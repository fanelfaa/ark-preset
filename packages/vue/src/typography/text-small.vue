<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { typographyVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = typographyVariants();
</script>

<template>
  <ark.small v-bind="{ ...$attrs, class: styles.small({ class: $attrs.class as ClassValue }) }">
    <slot />
  </ark.small>
</template>
