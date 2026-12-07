<script setup lang="ts">
import { Spinner } from "@ark-preset/vue";
</script>

<template>
  <div class="flex items-center gap-2">
    <Spinner size="sm" />
    <span class="text-sm text-muted-foreground">Loading...</span>
  </div>
</template>
