<script lang="ts">
  import { Tooltip, TooltipTrigger, TooltipContent } from "../../src/tooltip";

  let { contentProps = {}, ...rootProps }: Record<string, any> = $props();
</script>

<Tooltip {...rootProps}>
  <TooltipTrigger>Hover me</TooltipTrigger>
  <TooltipContent {...contentProps}>Tip</TooltipContent>
</Tooltip>
