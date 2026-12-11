<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { tableVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"th">, PolymorphicProps<"th"> {}

  let { class: className, children, ...rest }: Props = $props();

  const styles = tableVariants();
</script>

<Ark as="th" class={styles.head({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
