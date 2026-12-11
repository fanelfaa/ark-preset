<script lang="ts">
  import { Tabs, type TabsRootProviderProps } from "@ark-ui/svelte/tabs";
  import type { ClassValue } from "tailwind-variants";
  import { tabsVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TabsRootProviderProps = $props();

  const styles = tabsVariants();
</script>

<Tabs.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Tabs.RootProvider>
