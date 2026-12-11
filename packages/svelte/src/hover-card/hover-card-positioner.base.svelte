<script lang="ts">
  import { HoverCard, type HoverCardPositionerProps } from "@ark-ui/svelte/hover-card";
  import type { ClassValue } from "tailwind-variants";
  import { hoverCardVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: HoverCardPositionerProps = $props();

  const styles = hoverCardVariants();
</script>

<HoverCard.Positioner bind:ref class={styles.positioner({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</HoverCard.Positioner>
