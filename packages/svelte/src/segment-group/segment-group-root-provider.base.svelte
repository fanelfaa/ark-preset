<script lang="ts">
  import { setContext } from "svelte";
  import { SegmentGroup, type SegmentGroupRootProviderProps } from "@ark-ui/svelte/segment-group";
  import type { ClassValue } from "tailwind-variants";
  import { segmentGroupVariants, type SegmentGroupVariants } from "@ark-preset/core";
  import { segmentGroupVariantKey, type SegmentGroupVariantContext } from "./segment-group-context";

  interface Props extends SegmentGroupRootProviderProps {
    variant?: SegmentGroupVariants["variant"];
    orientation?: SegmentGroupVariants["orientation"];
  }

  let {
    ref = $bindable(null),
    value,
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

<SegmentGroup.RootProvider
  bind:ref
  {value}
  class={styles.root({ variant, orientation, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</SegmentGroup.RootProvider>
