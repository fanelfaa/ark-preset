<script lang="ts">
  import { PinInput, type PinInputRootProviderProps } from "@ark-ui/svelte/pin-input";
  import type { ClassValue } from "tailwind-variants";
  import { pinInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PinInputRootProviderProps = $props();

  const styles = pinInputVariants();
</script>

<PinInput.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PinInput.RootProvider>
