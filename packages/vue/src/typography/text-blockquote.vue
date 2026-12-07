<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { typographyVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = typographyVariants();
</script>

<template>
  <ark.blockquote
    v-bind="{ ...$attrs, class: styles.blockquote({ class: $attrs.class as ClassValue }) }"
  >
    <slot />
  </ark.blockquote>
</template>
