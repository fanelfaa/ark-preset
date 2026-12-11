<script lang="ts">
  import { createListCollection } from "@ark-ui/svelte/select";
  import { createRawSnippet } from "svelte";
  import { Select, SelectLabel, SelectTrigger, SelectContent, SelectItem } from "../../src/select";

  let {
    searchable = false,
    clearable = false,
    onValueChange,
    onSearch,
  }: {
    searchable?: boolean;
    clearable?: boolean;
    onValueChange?: (details: unknown) => void;
    onSearch?: (value: string) => void;
  } = $props();

  const fruits = createListCollection({
    items: [
      { label: "Apple", value: "apple" },
      { label: "Banana", value: "banana" },
    ],
  });

  const fruit = createRawSnippet(() => ({ render: () => `<span>Fruit</span>` }));
</script>

<Select collection={fruits} {searchable} {onValueChange} {onSearch}>
  <SelectLabel>{@render fruit()}</SelectLabel>
  <SelectTrigger placeholder="Pick a fruit" {clearable} />
  <SelectContent>
    {#each fruits.items as item (item.value)}
      <SelectItem {item}>{item.label}</SelectItem>
    {/each}
  </SelectContent>
</Select>
