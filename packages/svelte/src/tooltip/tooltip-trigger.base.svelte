<script lang="ts">
  import { Tooltip, type TooltipTriggerProps } from "@ark-ui/svelte/tooltip";
  import type { ClassValue } from "tailwind-variants";
  import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

  interface Props extends TooltipTriggerProps {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
  }

  let { ref = $bindable(null), variant, size, class: className, children, ...rest }: Props = $props();
</script>

<Tooltip.Trigger
  bind:ref
  class={buttonVariants({ variant, size, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Tooltip.Trigger>
