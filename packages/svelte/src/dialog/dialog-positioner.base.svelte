<script lang="ts">
  import { Dialog, type DialogPositionerProps } from "@ark-ui/svelte/dialog";
  import type { ClassValue } from "tailwind-variants";
  import { dialogVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DialogPositionerProps = $props();

  const styles = dialogVariants();
</script>

<Dialog.Positioner bind:ref class={styles.positioner({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Dialog.Positioner>
