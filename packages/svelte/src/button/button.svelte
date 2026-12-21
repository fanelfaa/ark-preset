<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"button">, PolymorphicProps<"button"> {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
    emphasis?: ButtonVariants["emphasis"];
  }

  let { variant, size, emphasis, class: className, children, ...rest }: Props = $props();
</script>

<Ark
  as="button"
  class={buttonVariants({ variant, size, emphasis, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Ark>
