<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { breadcrumbVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = breadcrumbVariants();
</script>

<template>
  <ark.span v-bind="{ ...$attrs, class: styles.ellipsis({ class: $attrs.class as ClassValue }) }">
    <slot>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
        <circle cx="5" cy="12" r="1" />
      </svg>
    </slot>
  </ark.span>
</template>
