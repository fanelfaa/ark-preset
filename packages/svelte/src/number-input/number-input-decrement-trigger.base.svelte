<script lang="ts">
  import { NumberInput, type NumberInputDecrementTriggerProps } from "@ark-ui/svelte/number-input";
  import type { ClassValue } from "tailwind-variants";
  import { numberInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: NumberInputDecrementTriggerProps = $props();

  const styles = numberInputVariants();
</script>

<NumberInput.DecrementTrigger bind:ref class={styles.decrementTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</NumberInput.DecrementTrigger>
