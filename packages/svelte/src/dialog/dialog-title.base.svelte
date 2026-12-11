<script lang="ts">
  import { Dialog, type DialogTitleProps } from "@ark-ui/svelte/dialog";
  import type { ClassValue } from "tailwind-variants";
  import { dialogVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DialogTitleProps = $props();

  const styles = dialogVariants();
</script>

<Dialog.Title bind:ref class={styles.title({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Dialog.Title>
