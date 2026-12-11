<script lang="ts">
  import { Popover, type PopoverCloseTriggerProps } from "@ark-ui/svelte/popover";
  import type { ClassValue } from "tailwind-variants";
  import { popoverVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PopoverCloseTriggerProps = $props();

  const styles = popoverVariants();
</script>

<Popover.CloseTrigger bind:ref class={styles.closeTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Popover.CloseTrigger>
