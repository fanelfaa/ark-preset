<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { separatorVariants, type SeparatorVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"div">, PolymorphicProps<"div"> {
    orientation?: SeparatorVariants["orientation"];
  }

  let { orientation, class: className, children, ...rest }: Props = $props();
</script>

<Ark
  as="div"
  role="separator"
  aria-orientation={orientation ?? "horizontal"}
  class={separatorVariants({ orientation, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Ark>
