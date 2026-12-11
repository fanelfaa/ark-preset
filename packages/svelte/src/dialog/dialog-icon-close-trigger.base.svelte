<script lang="ts">
  import { Dialog, type DialogCloseTriggerProps } from "@ark-ui/svelte/dialog";
  import type { ClassValue } from "tailwind-variants";
  import { dialogVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DialogCloseTriggerProps = $props();

  const styles = dialogVariants();
</script>

<Dialog.CloseTrigger bind:ref class={styles.closeTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Dialog.CloseTrigger>
