<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"button">, PolymorphicProps<"button"> {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
  }

  let { variant, size, class: className, children, ...rest }: Props = $props();
</script>

<Ark
  as="button"
  type="button"
  class={buttonVariants({ variant, size, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Ark>
