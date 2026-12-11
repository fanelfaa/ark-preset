<script lang="ts">
  import { Combobox, type ComboboxLabelProps } from "@ark-ui/svelte/combobox";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  interface Props extends ComboboxLabelProps {
    error?: boolean;
  }

  let { ref = $bindable(null), error, class: className, children, ...rest }: Props = $props();
</script>

<Combobox.Label bind:ref class={labelVariants({ error, class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Combobox.Label>
