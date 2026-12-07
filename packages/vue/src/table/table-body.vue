<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { tableVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = tableVariants();
</script>

<template>
  <ark.tbody v-bind="{ ...$attrs, class: styles.body({ class: $attrs.class as ClassValue }) }">
    <slot />
  </ark.tbody>
</template>
