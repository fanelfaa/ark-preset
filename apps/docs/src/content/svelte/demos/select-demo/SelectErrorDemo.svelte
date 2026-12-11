<script lang="ts">
  import { createListCollection } from "@ark-ui/svelte/select";
  import { SelectBase, SelectLabel, SelectTrigger, SelectContent, SelectItem } from "@ark-preset/svelte";

  const items = createListCollection({
    items: [
      { label: "Vue", value: "vue" },
      { label: "React", value: "react" },
    ],
  });
</script>

<SelectBase.Root collection={items} error>
  <SelectLabel>Framework</SelectLabel>
  <SelectTrigger placeholder="Select..." />
  <SelectContent>
    {#each items.items as item (item.value)}
      <SelectItem {item}>{item.label}</SelectItem>
    {/each}
  </SelectContent>
</SelectBase.Root>
