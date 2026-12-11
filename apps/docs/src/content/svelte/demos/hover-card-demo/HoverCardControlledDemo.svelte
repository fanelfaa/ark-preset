<script lang="ts">
  import { HoverCard, HoverCardTrigger, HoverCardContent } from "@ark-preset/svelte";

  let open = $state(false);
</script>

<div class="flex flex-col items-center gap-4">
  <p class="text-sm text-muted-foreground">Open: {open ? "true" : "false"}</p>
  <HoverCard bind:open>
    <HoverCardTrigger>Hover me</HoverCardTrigger>
    <HoverCardContent>
      <div class="text-sm">Controlled hover card</div>
    </HoverCardContent>
  </HoverCard>
</div>
