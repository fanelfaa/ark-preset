<script lang="ts">
  import { Collapsible, type CollapsibleTriggerProps } from "@ark-ui/svelte/collapsible";
  import type { ClassValue } from "tailwind-variants";
  import { collapsibleVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CollapsibleTriggerProps = $props();

  const styles = collapsibleVariants();
</script>

<Collapsible.Trigger bind:ref class={styles.trigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Collapsible.Trigger>
