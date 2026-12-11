<script lang="ts">
  import { setContext } from "svelte";
  import { SegmentGroup, type SegmentGroupRootProps } from "@ark-ui/svelte/segment-group";
  import type { ClassValue } from "tailwind-variants";
  import { segmentGroupVariants, type SegmentGroupVariants } from "@ark-preset/core";
  import { segmentGroupVariantKey, type SegmentGroupVariantContext } from "./segment-group-context";

  interface Props extends SegmentGroupRootProps {
    variant?: SegmentGroupVariants["variant"];
    orientation?: SegmentGroupVariants["orientation"];
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    variant,
    orientation,
    class: className,
    children,
    ...rest
  }: Props = $props();

  setContext<() => SegmentGroupVariantContext>(segmentGroupVariantKey, () => ({
    variant,
    orientation,
  }));

  const styles = segmentGroupVariants();
</script>

<SegmentGroup.Root
  bind:ref
  bind:value
  {orientation}
  class={styles.root({ variant, orientation, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</SegmentGroup.Root>
