<script lang="ts">
  import { NumberInput, type NumberInputControlProps } from "@ark-ui/svelte/number-input";
  import type { ClassValue } from "tailwind-variants";
  import { numberInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: NumberInputControlProps = $props();

  const styles = numberInputVariants();
</script>

<NumberInput.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</NumberInput.Control>
