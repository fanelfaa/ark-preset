<script lang="ts">
  import { Switch, type SwitchLabelProps } from "@ark-ui/svelte/switch";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SwitchLabelProps = $props();
</script>

<Switch.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Switch.Label>
