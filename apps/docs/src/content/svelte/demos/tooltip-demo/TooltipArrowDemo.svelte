<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent } from "@ark-preset/svelte";
</script>

<div class="flex justify-center">
  <Tooltip>
    <TooltipTrigger>With Arrow</TooltipTrigger>
    <TooltipContent useArrow>Tooltip with arrow</TooltipContent>
  </Tooltip>
</div>
