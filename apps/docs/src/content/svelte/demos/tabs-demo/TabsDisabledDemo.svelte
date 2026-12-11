<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@ark-preset/svelte";

  const tabs = [
    { value: "active", label: "Active", content: "This tab is enabled and functional." },
    { value: "settings", label: "Settings", content: "Configure your preferences here." },
    {
      value: "disabled",
      label: "Disabled",
      content: "This content is not accessible.",
      disabled: true,
    },
  ];
</script>

<div>
  <Tabs defaultValue="active">
    <TabsList>
      {#each tabs as tab (tab.value)}
        <TabsTrigger value={tab.value} disabled={tab.disabled}>
          {tab.label}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab (tab.value)}
      <TabsContent value={tab.value}>
        <div class="text-sm text-foreground">{tab.content}</div>
      </TabsContent>
    {/each}
  </Tabs>
</div>
