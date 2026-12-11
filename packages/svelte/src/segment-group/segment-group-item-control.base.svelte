<script lang="ts">
  import { SegmentGroup, type SegmentGroupItemControlProps } from "@ark-ui/svelte/segment-group";
  import type { ClassValue } from "tailwind-variants";
  import { segmentGroupVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SegmentGroupItemControlProps = $props();

  const styles = segmentGroupVariants();
</script>

<SegmentGroup.ItemControl bind:ref class={styles.itemControl({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</SegmentGroup.ItemControl>
