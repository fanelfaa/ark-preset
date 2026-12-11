<script lang="ts">
  import { createListCollection, useCombobox } from "@ark-ui/svelte/combobox";
  import {
    ComboboxRootProvider,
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

  const id = $props.id();

  const combobox = useCombobox(() => ({
    id,
    collection,
    defaultValue: ["solid"],
    onInputValueChange: (e) => {
      query = e.inputValue;
    },
  }));
</script>

<div class="space-y-4">
  <output class="block text-sm text-muted-foreground">
    Value: {JSON.stringify(combobox().value)}
  </output>

  <ComboboxRootProvider value={combobox}>
    <ComboboxLabel>Framework</ComboboxLabel>
    <ComboboxInputTrigger placeholder="Search frameworks..." />
    <ComboboxContent>
      {#each collection.items as item (item.value)}
        <ComboboxItem {item}>{item.label}</ComboboxItem>
      {/each}
    </ComboboxContent>
  </ComboboxRootProvider>
</div>
