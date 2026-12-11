<script lang="ts">
  import { Collapsible, type CollapsibleRootProps } from "@ark-ui/svelte/collapsible";
  import type { ClassValue } from "tailwind-variants";
  import { collapsibleVariants } from "@ark-preset/core";

  let { ref = $bindable(null), open = $bindable(), class: className, children, ...rest }: CollapsibleRootProps = $props();

  const styles = collapsibleVariants();
</script>

<Collapsible.Root bind:ref bind:open class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Collapsible.Root>
