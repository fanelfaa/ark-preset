<script lang="ts">
  import { Tabs, type TabsRootProps } from "@ark-ui/svelte/tabs";
  import type { ClassValue } from "tailwind-variants";
  import { tabsVariants } from "@ark-preset/core";

  let { ref = $bindable(null), value = $bindable(), class: className, children, ...rest }: TabsRootProps = $props();

  const styles = tabsVariants();
</script>

<Tabs.Root bind:ref bind:value class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Tabs.Root>
