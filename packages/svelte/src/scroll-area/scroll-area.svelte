<script lang="ts">
  import type { ScrollAreaRootProps } from "@ark-ui/svelte/scroll-area";
  import { ScrollAreaBase } from "./scroll-area.base";

  interface Props extends ScrollAreaRootProps {
    orientation?: "vertical" | "horizontal" | "both";
  }

  let { ref = $bindable(null), orientation = "vertical", children, ...rest }: Props = $props();
</script>

<ScrollAreaBase.Root bind:ref {...rest}>
  <ScrollAreaBase.Viewport>
    <ScrollAreaBase.Content>{@render children?.()}</ScrollAreaBase.Content>
  </ScrollAreaBase.Viewport>
  {#if orientation === "vertical" || orientation === "both"}
    <ScrollAreaBase.Scrollbar orientation="vertical">
      <ScrollAreaBase.Thumb />
    </ScrollAreaBase.Scrollbar>
  {/if}
  {#if orientation === "horizontal" || orientation === "both"}
    <ScrollAreaBase.Scrollbar orientation="horizontal">
      <ScrollAreaBase.Thumb />
    </ScrollAreaBase.Scrollbar>
  {/if}
  <ScrollAreaBase.Corner />
</ScrollAreaBase.Root>
