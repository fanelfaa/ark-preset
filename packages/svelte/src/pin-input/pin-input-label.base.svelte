<script lang="ts">
  import { PinInput, type PinInputLabelProps } from "@ark-ui/svelte/pin-input";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PinInputLabelProps = $props();
</script>

<PinInput.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</PinInput.Label>
