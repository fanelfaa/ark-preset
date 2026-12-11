<script lang="ts">
  import { Tooltip, type TooltipPositionerProps } from "@ark-ui/svelte/tooltip";
  import type { ClassValue } from "tailwind-variants";
  import { tooltipVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TooltipPositionerProps = $props();

  const styles = tooltipVariants();
</script>

<Tooltip.Positioner bind:ref class={styles.positioner({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Tooltip.Positioner>
