<script lang="ts">
  import { Popover, type PopoverPositionerProps } from "@ark-ui/svelte/popover";
  import type { ClassValue } from "tailwind-variants";
  import { popoverVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PopoverPositionerProps = $props();

  const styles = popoverVariants();
</script>

<Popover.Positioner bind:ref class={styles.positioner({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Popover.Positioner>
