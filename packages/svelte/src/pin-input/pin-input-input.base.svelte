<script lang="ts">
  import { PinInput, type PinInputInputProps } from "@ark-ui/svelte/pin-input";
  import type { ClassValue } from "tailwind-variants";
  import { pinInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PinInputInputProps = $props();

  const styles = pinInputVariants();
</script>

<PinInput.Input bind:ref class={styles.input({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PinInput.Input>
