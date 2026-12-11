<script lang="ts">
  import { Drawer, type DrawerTriggerProps } from "@ark-ui/svelte/drawer";
  import type { ClassValue } from "tailwind-variants";
  import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

  interface Props extends DrawerTriggerProps {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
  }

  let { ref = $bindable(null), variant, size, class: className, children, ...rest }: Props = $props();
</script>

<Drawer.Trigger
  bind:ref
  class={buttonVariants({ variant, size, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Drawer.Trigger>
