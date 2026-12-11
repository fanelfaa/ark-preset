<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { breadcrumbVariants } from "@ark-preset/core";

  type Props = HTMLProps<"span"> & PolymorphicProps<"span">;

  let { class: className, children, ...rest }: Props = $props();

  const styles = breadcrumbVariants();
</script>

<Ark as="span" class={styles.page({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
