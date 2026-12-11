<script lang="ts">
  import type { TabListProps } from "@ark-ui/svelte/tabs";
  import TabsIndicator from "./tabs-indicator.base.svelte";
  import TabsList from "./tabs-list.base.svelte";

  let { ref = $bindable(null), children, ...rest }: TabListProps = $props();
</script>

<TabsList bind:ref {...rest}>
  <TabsIndicator />
  {@render children?.()}
</TabsList>
