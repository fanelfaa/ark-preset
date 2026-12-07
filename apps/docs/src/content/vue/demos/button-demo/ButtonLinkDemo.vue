<script setup lang="ts">
import { buttonVariants } from "@ark-preset/vue";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <a :class="buttonVariants({ variant: 'link' })" href="#">Click here</a>
  </div>
</template>
