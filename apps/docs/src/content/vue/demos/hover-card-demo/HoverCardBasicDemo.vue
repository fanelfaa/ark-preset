<script setup lang="ts">
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@ark-preset/vue";
</script>

<template>
  <HoverCard>
    <HoverCardTrigger>Hover me</HoverCardTrigger>
    <HoverCardContent use-arrow>
      <div>Content displayed on hover</div>
    </HoverCardContent>
  </HoverCard>
</template>
