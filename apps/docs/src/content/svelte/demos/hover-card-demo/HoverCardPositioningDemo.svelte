<script lang="ts">
  import { HoverCard, HoverCardTrigger, HoverCardContent } from "@ark-preset/svelte";
</script>

<div class="flex flex-col items-center gap-4">
  <p class="text-sm text-muted-foreground mb-2">Positioned to the right</p>
  <HoverCard positioning={{ placement: "right" }}>
    <HoverCardTrigger>Hover me</HoverCardTrigger>
    <HoverCardContent>
      <div class="text-sm">Positioned to the right</div>
    </HoverCardContent>
  </HoverCard>
</div>
