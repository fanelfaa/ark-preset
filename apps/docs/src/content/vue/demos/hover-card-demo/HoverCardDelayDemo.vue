<script setup lang="ts">
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@ark-preset/vue";
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <p class="text-sm text-muted-foreground mb-2">Custom delay (200ms open, 100ms close)</p>
    <HoverCard :open-delay="200" :close-delay="100">
      <HoverCardTrigger>Hover me</HoverCardTrigger>
      <HoverCardContent>
        <div class="text-sm">Custom delay hover card</div>
      </HoverCardContent>
    </HoverCard>
  </div>
</template>
