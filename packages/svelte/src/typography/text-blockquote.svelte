<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { typographyVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"blockquote">, PolymorphicProps<"blockquote"> {}

  let { class: className, children, ...rest }: Props = $props();

  const styles = typographyVariants();
</script>

<Ark as="blockquote" class={styles.blockquote({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
