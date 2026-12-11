<script lang="ts">
  import { HoverCard, type HoverCardTriggerProps } from "@ark-ui/svelte/hover-card";
  import type { ClassValue } from "tailwind-variants";
  import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

  interface Props extends HoverCardTriggerProps {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
  }

  let { ref = $bindable(null), variant, size, class: className, children, ...rest }: Props = $props();
</script>

<HoverCard.Trigger
  bind:ref
  class={buttonVariants({ variant, size, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</HoverCard.Trigger>
