<script lang="ts">
  import { NumberInput, type NumberInputScrubberProps } from "@ark-ui/svelte/number-input";
  import type { ClassValue } from "tailwind-variants";
  import { numberInputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: NumberInputScrubberProps = $props();

  const styles = numberInputVariants();
</script>

<NumberInput.Scrubber bind:ref class={styles.scrubber({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</NumberInput.Scrubber>
