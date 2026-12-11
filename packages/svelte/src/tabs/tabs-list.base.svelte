<script lang="ts">
  import { Tabs, type TabListProps } from "@ark-ui/svelte/tabs";
  import type { ClassValue } from "tailwind-variants";
  import { tabsVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TabListProps = $props();

  const styles = tabsVariants();
</script>

<Tabs.List bind:ref class={styles.list({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Tabs.List>
