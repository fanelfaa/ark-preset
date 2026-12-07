<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { tableVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = tableVariants();
</script>

<template>
  <ark.caption v-bind="{ ...$attrs, class: styles.caption({ class: $attrs.class as ClassValue }) }">
    <slot />
  </ark.caption>
</template>
