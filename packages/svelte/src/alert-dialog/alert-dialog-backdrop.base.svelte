<script lang="ts">
  import { Dialog, type DialogBackdropProps } from "@ark-ui/svelte/dialog";
  import type { ClassValue } from "tailwind-variants";
  import { alertDialogVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DialogBackdropProps = $props();

  const styles = alertDialogVariants();
</script>

<Dialog.Backdrop bind:ref class={styles.backdrop({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Dialog.Backdrop>
