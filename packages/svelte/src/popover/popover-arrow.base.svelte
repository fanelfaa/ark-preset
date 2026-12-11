<script lang="ts">
  import { Popover, type PopoverArrowProps } from "@ark-ui/svelte/popover";
  import type { ClassValue } from "tailwind-variants";
  import { popoverVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PopoverArrowProps = $props();

  const styles = popoverVariants();
</script>

<Popover.Arrow bind:ref class={styles.arrow({ class: className as ClassValue })} {...rest}>
  {#if children}
    {@render children()}
  {:else}
    <Popover.ArrowTip class={styles.arrowTip()} />
  {/if}
</Popover.Arrow>
