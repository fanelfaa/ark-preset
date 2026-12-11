<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { skeletonVariants } from "@ark-preset/core";

  let { class: className, children, ...rest }: HTMLProps<"div"> & PolymorphicProps<"div"> = $props();
</script>

<Ark as="div" class={skeletonVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Ark>
