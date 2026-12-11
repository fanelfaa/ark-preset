<script lang="ts">
  import { Dialog, type DialogTitleProps } from "@ark-ui/svelte/dialog";
  import type { ClassValue } from "tailwind-variants";
  import { alertDialogVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DialogTitleProps = $props();

  const styles = alertDialogVariants();
</script>

<Dialog.Title bind:ref class={styles.title({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Dialog.Title>
