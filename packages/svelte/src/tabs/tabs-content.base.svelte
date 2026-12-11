<script lang="ts">
  import { Tabs, type TabContentProps } from "@ark-ui/svelte/tabs";
  import type { ClassValue } from "tailwind-variants";
  import { tabsVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: TabContentProps = $props();

  const styles = tabsVariants();
</script>

<Tabs.Content bind:ref class={styles.content({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Tabs.Content>
