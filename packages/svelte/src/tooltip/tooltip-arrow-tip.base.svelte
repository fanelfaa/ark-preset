<script lang="ts">
  import { Tooltip, type TooltipArrowTipProps } from "@ark-ui/svelte/tooltip";
  import type { ClassValue } from "tailwind-variants";
  import { tooltipVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TooltipArrowTipProps = $props();

  const styles = tooltipVariants();
</script>

<Tooltip.ArrowTip bind:ref class={styles.arrowTip({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Tooltip.ArrowTip>
