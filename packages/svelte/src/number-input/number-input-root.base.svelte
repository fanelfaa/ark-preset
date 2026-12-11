<script lang="ts">
  import { NumberInput, type NumberInputRootProps } from "@ark-ui/svelte/number-input";
  import type { ClassValue } from "tailwind-variants";
  import { numberInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), value = $bindable(), class: className, children, ...rest }: NumberInputRootProps = $props();

  const styles = numberInputVariants();
</script>

<NumberInput.Root bind:ref bind:value class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</NumberInput.Root>
