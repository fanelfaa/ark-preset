<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { tableVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"table">, PolymorphicProps<"table"> {}

  let { class: className, children, ...rest }: Props = $props();

  const styles = tableVariants();
</script>

<Ark as="table" class={styles.table({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
