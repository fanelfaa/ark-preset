<script lang="ts">
  import { RadioGroup, type RadioGroupLabelProps } from "@ark-ui/svelte/radio-group";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: RadioGroupLabelProps = $props();
</script>

<RadioGroup.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</RadioGroup.Label>
