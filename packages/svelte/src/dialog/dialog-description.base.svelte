<script lang="ts">
  import { Dialog, type DialogDescriptionProps } from "@ark-ui/svelte/dialog";
  import type { ClassValue } from "tailwind-variants";
  import { dialogVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DialogDescriptionProps = $props();

  const styles = dialogVariants();
</script>

<Dialog.Description bind:ref class={styles.description({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Dialog.Description>
