<script lang="ts">
  import { NumberInput, type NumberInputIncrementTriggerProps } from "@ark-ui/svelte/number-input";
  import type { ClassValue } from "tailwind-variants";
  import { numberInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: NumberInputIncrementTriggerProps = $props();

  const styles = numberInputVariants();
</script>

<NumberInput.IncrementTrigger bind:ref class={styles.incrementTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</NumberInput.IncrementTrigger>
