<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { alertVariants } from "@ark-preset/core";

  type Props = HTMLProps<"h5"> & PolymorphicProps<"h5">;

  let { class: className, children, ...rest }: Props = $props();

  const styles = alertVariants();
</script>

<Ark as="h5" class={styles.title({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
