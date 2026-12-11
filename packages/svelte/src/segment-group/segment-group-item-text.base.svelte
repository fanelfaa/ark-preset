<script lang="ts">
  import { SegmentGroup, type SegmentGroupItemTextProps } from "@ark-ui/svelte/segment-group";
  import type { ClassValue } from "tailwind-variants";
  import { segmentGroupVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SegmentGroupItemTextProps = $props();

  const styles = segmentGroupVariants();
</script>

<SegmentGroup.ItemText bind:ref class={styles.itemText({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</SegmentGroup.ItemText>
