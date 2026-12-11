<script lang="ts">
  import { HoverCard, type HoverCardArrowProps } from "@ark-ui/svelte/hover-card";
  import type { ClassValue } from "tailwind-variants";
  import { hoverCardVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: HoverCardArrowProps = $props();

  const styles = hoverCardVariants();
</script>

<HoverCard.Arrow bind:ref class={styles.arrow({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</HoverCard.Arrow>
