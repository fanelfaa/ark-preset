<script lang="ts">
  import type { SegmentGroupItemProps } from "@ark-ui/svelte/segment-group";
  import type { SegmentGroupVariants } from "@ark-preset/core";
  import { SegmentGroupBase } from "./segment-group.base";

  interface Props extends SegmentGroupItemProps {
    variant?: SegmentGroupVariants["variant"];
    orientation?: SegmentGroupVariants["orientation"];
  }

  let { ref = $bindable(null), children, ...rest }: Props = $props();
</script>

<SegmentGroupBase.Item bind:ref {...rest}>
  <SegmentGroupBase.ItemText>{@render children?.()}</SegmentGroupBase.ItemText>
  <SegmentGroupBase.ItemControl />
  <SegmentGroupBase.ItemHiddenInput />
</SegmentGroupBase.Item>
