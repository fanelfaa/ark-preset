<script setup lang="ts">
import { ark } from "@ark-ui/vue/factory";

defineOptions({ inheritAttrs: false });
</script>

<template>
  <ark.nav aria-label="breadcrumb" v-bind="$attrs">
    <slot />
  </ark.nav>
</template>
