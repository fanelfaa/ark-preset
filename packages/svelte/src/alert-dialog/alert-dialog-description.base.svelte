<script lang="ts">
  import { Dialog, type DialogDescriptionProps } from "@ark-ui/svelte/dialog";
  import type { ClassValue } from "tailwind-variants";
  import { alertDialogVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DialogDescriptionProps = $props();

  const styles = alertDialogVariants();
</script>

<Dialog.Description bind:ref class={styles.description({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Dialog.Description>
