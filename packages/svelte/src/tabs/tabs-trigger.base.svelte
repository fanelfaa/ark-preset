<script lang="ts">
  import { Tabs, type TabTriggerProps } from "@ark-ui/svelte/tabs";
  import type { ClassValue } from "tailwind-variants";
  import { tabsVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TabTriggerProps = $props();

  const styles = tabsVariants();
</script>

<Tabs.Trigger bind:ref class={styles.trigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Tabs.Trigger>
