<script setup lang="ts">
import { ref } from "vue";
import { Tooltip, TooltipTrigger, TooltipContent } from "@ark-preset/vue";

const open = ref(false);
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <button
      class="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-transparent px-4 py-2 text-sm font-medium text-foreground ring-offset-background transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      @click="open = !open"
    >
      {{ open ? "Close" : "Open" }} tooltip
    </button>
    <Tooltip v-model:open="open">
      <TooltipTrigger>Hover or click above</TooltipTrigger>
      <TooltipContent>Controlled tooltip</TooltipContent>
    </Tooltip>
  </div>
</template>
