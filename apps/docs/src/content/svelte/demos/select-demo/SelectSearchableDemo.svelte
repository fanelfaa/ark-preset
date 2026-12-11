<script lang="ts">
  import { createListCollection } from "@ark-ui/svelte/select";
  import { Select, SelectLabel, SelectTrigger, SelectContent, SelectItem } from "@ark-preset/svelte";

  const allItems = [
    { label: "Vue", value: "vue" },
    { label: "React", value: "react" },
    { label: "Solid.js", value: "solid" },
    { label: "Svelte", value: "svelte" },
    { label: "Angular", value: "angular" },
    { label: "Ember", value: "ember" },
    { label: "Lit", value: "lit" },
    { label: "Preact", value: "preact" },
  ];

  let query = $state("");
  const collection = $derived(
    createListCollection({
      items: allItems.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
    }),
  );
</script>

<Select {collection} searchable onSearch={(value) => (query = value)}>
  <SelectLabel>Framework</SelectLabel>
  <SelectTrigger placeholder="Select a framework" />
  <SelectContent>
    {#each collection.items as item (item.value)}
      <SelectItem {item}>{item.label}</SelectItem>
    {/each}
  </SelectContent>
</Select>
