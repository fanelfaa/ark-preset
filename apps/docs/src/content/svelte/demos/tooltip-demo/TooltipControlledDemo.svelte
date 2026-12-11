<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent } from "@ark-preset/svelte";

  let open = $state(false);
</script>

<div class="flex flex-col items-center gap-4">
  <button
    class="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-transparent px-4 py-2 text-sm font-medium text-foreground ring-offset-background transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    onclick={() => (open = !open)}
  >
    {open ? "Close" : "Open"} tooltip
  </button>
  <Tooltip bind:open>
    <TooltipTrigger>Hover or click above</TooltipTrigger>
    <TooltipContent>Controlled tooltip</TooltipContent>
  </Tooltip>
</div>
