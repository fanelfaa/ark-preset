<script lang="ts">
  import { NumberInput, type NumberInputInputProps } from "@ark-ui/svelte/number-input";
  import type { ClassValue } from "tailwind-variants";
  import { numberInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: NumberInputInputProps = $props();

  const styles = numberInputVariants();
</script>

<NumberInput.Input bind:ref class={styles.input({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</NumberInput.Input>
