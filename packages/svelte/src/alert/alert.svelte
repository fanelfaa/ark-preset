<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { alertVariants, type AlertVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"div">, PolymorphicProps<"div"> {
    variant?: AlertVariants["variant"];
  }

  let { variant, class: className, children, ...rest }: Props = $props();
</script>

<Ark
  as="div"
  role="alert"
  class={alertVariants({ variant }).root({ class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Ark>
