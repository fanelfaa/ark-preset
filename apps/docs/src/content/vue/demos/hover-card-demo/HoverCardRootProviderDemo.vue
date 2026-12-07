<script setup lang="ts">
import { useHoverCard } from "@ark-ui/vue/hover-card";
import { HoverCardBase } from "@ark-preset/vue";

const machine = useHoverCard({ openDelay: 200, closeDelay: 100 });
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <p class="text-sm text-muted-foreground mb-2">RootProvider pattern</p>
    <HoverCardBase.RootProvider :value="machine">
      <HoverCardBase.Trigger>Hover me</HoverCardBase.Trigger>
      <HoverCardBase.Positioner>
        <HoverCardBase.Content>
          <div class="text-sm">Content controlled via machine</div>
        </HoverCardBase.Content>
      </HoverCardBase.Positioner>
    </HoverCardBase.RootProvider>
  </div>
</template>
