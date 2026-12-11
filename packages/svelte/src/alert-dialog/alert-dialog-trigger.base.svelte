<script lang="ts">
  import { Dialog, type DialogTriggerProps } from "@ark-ui/svelte/dialog";
  import type { ClassValue } from "tailwind-variants";
  import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

  interface Props extends DialogTriggerProps {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
  }

  let { ref = $bindable(null), variant, size, class: className, children, ...rest }: Props = $props();
</script>

<Dialog.Trigger
  bind:ref
  class={buttonVariants({ variant, size, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Dialog.Trigger>
