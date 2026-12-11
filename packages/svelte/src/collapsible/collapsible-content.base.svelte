<script lang="ts">
  import { Collapsible, type CollapsibleContentProps } from "@ark-ui/svelte/collapsible";
  import type { ClassValue } from "tailwind-variants";
  import { collapsibleVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CollapsibleContentProps = $props();

  const styles = collapsibleVariants();
</script>

<Collapsible.Content bind:ref class={styles.content({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Collapsible.Content>
