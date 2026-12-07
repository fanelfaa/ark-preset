<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { typographyVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = typographyVariants();
</script>

<template>
  <ark.ul v-bind="{ ...$attrs, class: styles.list({ class: $attrs.class as ClassValue }) }">
    <slot />
  </ark.ul>
</template>
