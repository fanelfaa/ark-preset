<script lang="ts">
  import type { HoverCardContentProps } from "@ark-ui/svelte/hover-card";
  import { Portal } from "@ark-ui/svelte/portal";
  import { HoverCardBase } from "./hover-card.base";

  interface Props extends HoverCardContentProps {
    /** When true, renders an arrow pointing to the trigger element */
    useArrow?: boolean;
  }

  let { ref = $bindable(null), useArrow = false, children, ...rest }: Props = $props();
</script>

<Portal>
  <HoverCardBase.Positioner>
    <HoverCardBase.Content bind:ref {...rest}>
      {#if useArrow}
        <HoverCardBase.Arrow>
          <HoverCardBase.ArrowTip />
        </HoverCardBase.Arrow>
      {/if}
      {@render children?.()}
    </HoverCardBase.Content>
  </HoverCardBase.Positioner>
</Portal>
