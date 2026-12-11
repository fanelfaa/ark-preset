<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { typographyVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"h1">, PolymorphicProps<"h1"> {
    level?: 1 | 2 | 3 | 4 | 5 | 6;
  }

  let { level = 1, class: className, children, ...rest }: Props = $props();

  const styles = typographyVariants();
  const tag = $derived(`h${level}` as const);
</script>

<Ark as={tag as "h1"} class={styles[tag]({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
