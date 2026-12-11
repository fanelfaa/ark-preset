<script lang="ts">
  import { SegmentGroup, type SegmentGroupLabelProps } from "@ark-ui/svelte/segment-group";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SegmentGroupLabelProps = $props();
</script>

<SegmentGroup.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</SegmentGroup.Label>
