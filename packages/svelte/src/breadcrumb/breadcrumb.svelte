<script lang="ts">
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";

  type Props = HTMLProps<"nav"> & PolymorphicProps<"nav">;

  let { children, ...rest }: Props = $props();
</script>

<Ark as="nav" aria-label="breadcrumb" {...rest}>
  {@render children?.()}
</Ark>
