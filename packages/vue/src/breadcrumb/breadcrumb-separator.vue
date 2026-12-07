<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { breadcrumbVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = breadcrumbVariants();
</script>

<template>
  <ark.li v-bind="{ ...$attrs, class: styles.separator({ class: $attrs.class as ClassValue }) }">
    <slot>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </slot>
  </ark.li>
</template>
