<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { typographyVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"div">, PolymorphicProps<"div"> {}

  let { class: className, children, ...rest }: Props = $props();

  const styles = typographyVariants();
</script>

<Ark as="div" class={styles.large({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
