<script lang="ts">
  import { Tooltip, type TooltipArrowProps } from "@ark-ui/svelte/tooltip";
  import type { ClassValue } from "tailwind-variants";
  import { tooltipVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TooltipArrowProps = $props();

  const styles = tooltipVariants();
</script>

<Tooltip.Arrow bind:ref class={styles.arrow({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Tooltip.Arrow>
