<script lang="ts">
  import type { TooltipContentProps } from "@ark-ui/svelte/tooltip";
  import { TooltipBase } from "./tooltip.base";

  interface Props extends TooltipContentProps {
    /** When true, renders an arrow pointing to the trigger element */
    useArrow?: boolean;
  }

  let { ref = $bindable(null), useArrow = false, children, ...rest }: Props = $props();
</script>

<TooltipBase.Positioner>
  <TooltipBase.Content bind:ref {...rest}>
    {#if useArrow}
      <TooltipBase.Arrow>
        <TooltipBase.ArrowTip />
      </TooltipBase.Arrow>
    {/if}
    {@render children?.()}
  </TooltipBase.Content>
</TooltipBase.Positioner>
