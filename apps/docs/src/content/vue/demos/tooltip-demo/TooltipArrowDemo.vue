<script setup lang="ts">
import { Tooltip, TooltipTrigger, TooltipContent } from "@ark-preset/vue";
</script>

<template>
  <div class="flex justify-center">
    <Tooltip>
      <TooltipTrigger>With Arrow</TooltipTrigger>
      <TooltipContent use-arrow>Tooltip with arrow</TooltipContent>
    </Tooltip>
  </div>
</template>
