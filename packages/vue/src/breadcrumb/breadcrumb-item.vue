<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { breadcrumbVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = breadcrumbVariants();
</script>

<template>
  <ark.li v-bind="{ ...$attrs, class: styles.item({ class: $attrs.class as ClassValue }) }">
    <slot />
  </ark.li>
</template>
