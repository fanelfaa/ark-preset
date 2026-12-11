<script lang="ts">
  import { createListCollection } from "@ark-ui/svelte/combobox";
  import {
    Combobox,
    ComboboxLabel,
    ComboboxInputTrigger,
    ComboboxContent,
    ComboboxItem,
  } from "../../src/combobox";

  let { clearable, placeholder }: { clearable?: boolean; placeholder?: string } = $props();

  const collection = createListCollection({
    items: [
      { label: "React", value: "react" },
      { label: "Vue", value: "vue" },
    ],
  });
</script>

<Combobox {collection}>
  <ComboboxLabel>Framework</ComboboxLabel>
  <ComboboxInputTrigger {clearable} {placeholder} />
  <ComboboxContent>
    {#each collection.items as item (item.value)}
      <ComboboxItem {item}>{item.label}</ComboboxItem>
    {/each}
  </ComboboxContent>
</Combobox>
