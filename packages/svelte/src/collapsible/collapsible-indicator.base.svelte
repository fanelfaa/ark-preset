<script lang="ts">
  import { Collapsible, type CollapsibleIndicatorProps } from "@ark-ui/svelte/collapsible";
  import type { ClassValue } from "tailwind-variants";
  import { collapsibleVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CollapsibleIndicatorProps = $props();

  const styles = collapsibleVariants();
</script>

<Collapsible.Indicator bind:ref class={styles.indicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Collapsible.Indicator>
