<script lang="ts">
  import { createListCollection } from "@ark-ui/svelte/combobox";
  import {
    Combobox,
    ComboboxLabel,
    ComboboxInputTrigger,
    ComboboxContent,
    ComboboxItem,
  } from "@ark-preset/svelte";

  const allItems = [
    { label: "React", value: "react" },
    { label: "Solid.js", value: "solid" },
    { label: "Vue", value: "vue" },
    { label: "Svelte", value: "svelte" },
  ];

  let query = $state("");
  const collection = $derived(
    createListCollection({
      items: allItems.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
    }),
  );
</script>

<div>
  <Combobox {collection} onInputValueChange={(e) => (query = e.inputValue)}>
    <ComboboxLabel>Framework</ComboboxLabel>
    <ComboboxInputTrigger placeholder="Search frameworks..." clearable />
    <ComboboxContent>
      {#each collection.items as item (item.value)}
        <ComboboxItem {item}>{item.label}</ComboboxItem>
      {/each}
    </ComboboxContent>
  </Combobox>
</div>
