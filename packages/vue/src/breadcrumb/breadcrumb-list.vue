<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { breadcrumbVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = breadcrumbVariants();
</script>

<template>
  <ark.ol v-bind="{ ...$attrs, class: styles.list({ class: $attrs.class as ClassValue }) }">
    <slot />
  </ark.ol>
</template>
