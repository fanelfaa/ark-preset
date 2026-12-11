<script lang="ts">
  import type { SegmentGroupRootProps } from "@ark-ui/svelte/segment-group";
  import type { SegmentGroupVariants } from "@ark-preset/core";
  import { SegmentGroupBase } from "./segment-group.base";

  interface Props extends SegmentGroupRootProps {
    variant?: SegmentGroupVariants["variant"];
    orientation?: SegmentGroupVariants["orientation"];
  }

  let { ref = $bindable(null), value = $bindable(), children, ...rest }: Props = $props();
</script>

<SegmentGroupBase.Root bind:ref bind:value {...rest}>
  <SegmentGroupBase.Indicator />
  {@render children?.()}
</SegmentGroupBase.Root>
