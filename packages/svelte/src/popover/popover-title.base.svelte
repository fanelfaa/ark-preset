<script lang="ts">
  import { Popover, type PopoverTitleProps } from "@ark-ui/svelte/popover";
  import type { ClassValue } from "tailwind-variants";
  import { popoverVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PopoverTitleProps = $props();

  const styles = popoverVariants();
</script>

<Popover.Title bind:ref class={styles.title({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Popover.Title>
