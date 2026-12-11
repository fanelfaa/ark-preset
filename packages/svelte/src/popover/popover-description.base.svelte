<script lang="ts">
  import { Popover, type PopoverDescriptionProps } from "@ark-ui/svelte/popover";
  import type { ClassValue } from "tailwind-variants";
  import { popoverVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PopoverDescriptionProps = $props();

  const styles = popoverVariants();
</script>

<Popover.Description bind:ref class={styles.description({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Popover.Description>
