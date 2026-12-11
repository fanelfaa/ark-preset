<script lang="ts">
  import { HoverCard, type HoverCardContentProps } from "@ark-ui/svelte/hover-card";
  import type { ClassValue } from "tailwind-variants";
  import { hoverCardVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: HoverCardContentProps = $props();

  const styles = hoverCardVariants();
</script>

<HoverCard.Content bind:ref class={styles.content({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</HoverCard.Content>
