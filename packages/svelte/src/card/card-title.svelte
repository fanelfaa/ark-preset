<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { cardVariants } from "@ark-preset/core";

  type Props = HTMLProps<"h3"> & PolymorphicProps<"h3">;

  let { class: className, children, ...rest }: Props = $props();

  const styles = cardVariants();
</script>

<Ark as="h3" class={styles.title({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
