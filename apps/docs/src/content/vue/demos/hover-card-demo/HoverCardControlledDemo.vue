<script setup lang="ts">
import { ref } from "vue";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@ark-preset/vue";

const open = ref(false);
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <p class="text-sm text-muted-foreground">Open: {{ open ? "true" : "false" }}</p>
    <HoverCard v-model:open="open">
      <HoverCardTrigger>Hover me</HoverCardTrigger>
      <HoverCardContent>
        <div class="text-sm">Controlled hover card</div>
      </HoverCardContent>
    </HoverCard>
  </div>
</template>
