<script lang="ts">
  import { PinInput, type PinInputControlProps } from "@ark-ui/svelte/pin-input";
  import type { ClassValue } from "tailwind-variants";
  import { pinInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PinInputControlProps = $props();

  const styles = pinInputVariants();
</script>

<PinInput.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PinInput.Control>
