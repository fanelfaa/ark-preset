<script lang="ts">
  import { Dialog, type DialogContentProps } from "@ark-ui/svelte/dialog";
  import type { ClassValue } from "tailwind-variants";
  import { alertDialogVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DialogContentProps = $props();

  const styles = alertDialogVariants();
</script>

<Dialog.Content bind:ref class={styles.content({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Dialog.Content>
