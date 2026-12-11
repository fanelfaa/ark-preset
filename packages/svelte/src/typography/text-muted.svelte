<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { typographyVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"p">, PolymorphicProps<"p"> {}

  let { class: className, children, ...rest }: Props = $props();

  const styles = typographyVariants();
</script>

<Ark as="p" class={styles.muted({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
