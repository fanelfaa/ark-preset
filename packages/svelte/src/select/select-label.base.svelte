<script lang="ts">
  import { Select, type SelectLabelProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  interface Props extends SelectLabelProps {
    error?: boolean;
  }

  let { ref = $bindable(null), error, class: className, children, ...rest }: Props = $props();
</script>

<Select.Label bind:ref class={labelVariants({ error, class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.Label>
