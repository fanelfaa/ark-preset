<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { badgeVariants, type BadgeVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"span">, PolymorphicProps<"span"> {
    variant?: BadgeVariants["variant"];
  }

  let { variant, class: className, children, ...rest }: Props = $props();
</script>

<Ark as="span" class={badgeVariants({ variant, class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
