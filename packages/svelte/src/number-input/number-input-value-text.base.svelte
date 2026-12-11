<script lang="ts">
  import { NumberInput, type NumberInputValueTextProps } from "@ark-ui/svelte/number-input";
  import type { ClassValue } from "tailwind-variants";
  import { numberInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: NumberInputValueTextProps = $props();

  const styles = numberInputVariants();
</script>

<NumberInput.ValueText bind:ref class={styles.valueText({ class: className as ClassValue })} {...rest} {children} />
