<script lang="ts">
  import { TabsBase, TabsList, TabsTrigger, TabsContent } from "@ark-preset/svelte";
  import { useTabs } from "@ark-ui/svelte/tabs";

  const tabData = [
    {
      value: "overview",
      label: "Overview",
      content: "Tabs organize content into separate views where only one view is visible at a time.",
    },
    {
      value: "usage",
      label: "Usage",
      content: "Use Tabs to switch between different sections of content without navigating away.",
    },
  ];

  const id = $props.id();

  const tabs = useTabs({ id, defaultValue: "overview" });
</script>

<div class="space-y-4">
  <output class="block text-sm text-muted-foreground">
    Value: {JSON.stringify(tabs().value)}
  </output>
  <TabsBase.RootProvider value={tabs}>
    <TabsList>
      {#each tabData as tab (tab.value)}
        <TabsTrigger value={tab.value}>
          {tab.label}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabData as tab (tab.value)}
      <TabsContent value={tab.value}>
        {tab.content}
      </TabsContent>
    {/each}
  </TabsBase.RootProvider>
</div>
