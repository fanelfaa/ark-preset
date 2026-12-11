<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { breadcrumbVariants } from "@ark-preset/core";

  type Props = HTMLProps<"ol"> & PolymorphicProps<"ol">;

  let { class: className, children, ...rest }: Props = $props();

  const styles = breadcrumbVariants();
</script>

<Ark as="ol" class={styles.list({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
