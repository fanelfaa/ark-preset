<script lang="ts">
  import { createListCollection } from "@ark-ui/svelte/select";
  import { Select, SelectLabel, SelectTrigger, SelectContent, SelectItem } from "@ark-preset/svelte";

  const frameworks = createListCollection({
    items: [
      { label: "Vue", value: "vue" },
      { label: "React", value: "react" },
      { label: "Solid.js", value: "solid" },
      { label: "Svelte", value: "svelte" },
    ],
  });
</script>

<Select collection={frameworks} multiple>
  <SelectLabel>Framework</SelectLabel>
  <SelectTrigger placeholder="Select a framework" clearable />
  <SelectContent>
    {#each frameworks.items as item (item.value)}
      <SelectItem {item}>{item.label}</SelectItem>
    {/each}
  </SelectContent>
</Select>
