<script lang="ts">
  import { getContext } from "svelte";
  import { SegmentGroup, type SegmentGroupIndicatorProps } from "@ark-ui/svelte/segment-group";
  import type { ClassValue } from "tailwind-variants";
  import { segmentGroupVariants, type SegmentGroupVariants } from "@ark-preset/core";
  import { segmentGroupVariantKey, type SegmentGroupVariantContext } from "./segment-group-context";

  interface Props extends SegmentGroupIndicatorProps {
    variant?: SegmentGroupVariants["variant"];
    orientation?: SegmentGroupVariants["orientation"];
  }

  let {
    ref = $bindable(null),
    variant,
    orientation,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const ctx = getContext<(() => SegmentGroupVariantContext) | undefined>(segmentGroupVariantKey)?.();
  const styles = segmentGroupVariants();
</script>

<SegmentGroup.Indicator
  bind:ref
  class={styles.indicator({
    variant: variant ?? ctx?.variant,
    orientation: orientation ?? ctx?.orientation,
    class: className as ClassValue,
  })}
  {...rest}
>
  {@render children?.()}
</SegmentGroup.Indicator>
