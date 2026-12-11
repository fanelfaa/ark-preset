<script lang="ts">
  import { Tabs, type TabIndicatorProps } from "@ark-ui/svelte/tabs";
  import type { ClassValue } from "tailwind-variants";
  import { tabsVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TabIndicatorProps = $props();

  const styles = tabsVariants();
</script>

<Tabs.Indicator bind:ref class={styles.indicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Tabs.Indicator>
