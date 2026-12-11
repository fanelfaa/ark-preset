<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { tableVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"thead">, PolymorphicProps<"thead"> {}

  let { class: className, children, ...rest }: Props = $props();

  const styles = tableVariants();
</script>

<Ark as="thead" class={styles.header({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
