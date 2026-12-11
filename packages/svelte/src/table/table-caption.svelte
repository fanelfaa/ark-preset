<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { tableVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"caption">, PolymorphicProps<"caption"> {}

  let { class: className, children, ...rest }: Props = $props();

  const styles = tableVariants();
</script>

<Ark as="caption" class={styles.caption({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
