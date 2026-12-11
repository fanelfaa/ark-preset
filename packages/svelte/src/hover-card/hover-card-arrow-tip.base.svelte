<script lang="ts">
  import { HoverCard, type HoverCardArrowTipProps } from "@ark-ui/svelte/hover-card";
  import type { ClassValue } from "tailwind-variants";
  import { hoverCardVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: HoverCardArrowTipProps = $props();

  const styles = hoverCardVariants();
</script>

<HoverCard.ArrowTip bind:ref class={styles.arrowTip({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</HoverCard.ArrowTip>
