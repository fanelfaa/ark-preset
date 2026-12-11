<script lang="ts">
  import { Collapsible, type CollapsibleRootProviderProps } from "@ark-ui/svelte/collapsible";
  import type { ClassValue } from "tailwind-variants";
  import { collapsibleVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CollapsibleRootProviderProps = $props();

  const styles = collapsibleVariants();
</script>

<Collapsible.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Collapsible.RootProvider>
