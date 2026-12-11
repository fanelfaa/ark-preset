<script lang="ts">
  import { Popover, type PopoverTriggerProps } from "@ark-ui/svelte/popover";
  import type { ClassValue } from "tailwind-variants";
  import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

  interface Props extends PopoverTriggerProps {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
  }

  let { ref = $bindable(null), variant, size, class: className, children, ...rest }: Props = $props();
</script>

<Popover.Trigger
  bind:ref
  class={buttonVariants({ variant, size, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Popover.Trigger>
