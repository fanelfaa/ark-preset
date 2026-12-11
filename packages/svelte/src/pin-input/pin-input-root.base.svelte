<script lang="ts">
  import { PinInput, type PinInputRootProps } from "@ark-ui/svelte/pin-input";
  import type { ClassValue } from "tailwind-variants";
  import { pinInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), value = $bindable(), class: className, children, ...rest }: PinInputRootProps = $props();

  const styles = pinInputVariants();
</script>

<PinInput.Root bind:ref bind:value class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PinInput.Root>
