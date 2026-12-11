<script lang="ts">
  import { NumberInput, type NumberInputLabelProps } from "@ark-ui/svelte/number-input";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: NumberInputLabelProps = $props();
</script>

<NumberInput.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</NumberInput.Label>
