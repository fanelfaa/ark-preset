<script lang="ts">
  import { Checkbox, type CheckboxLabelProps } from "@ark-ui/svelte/checkbox";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CheckboxLabelProps = $props();
</script>

<Checkbox.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Checkbox.Label>
