<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { cardVariants } from "@ark-preset/core";

  type Props = HTMLProps<"p"> & PolymorphicProps<"p">;

  let { class: className, children, ...rest }: Props = $props();

  const styles = cardVariants();
</script>

<Ark as="p" class={styles.description({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
