<script lang="ts">
  import { Popover, type PopoverIndicatorProps } from "@ark-ui/svelte/popover";
  import type { ClassValue } from "tailwind-variants";
  import { popoverVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PopoverIndicatorProps = $props();

  const styles = popoverVariants();
</script>

<Popover.Indicator bind:ref class={styles.indicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Popover.Indicator>
