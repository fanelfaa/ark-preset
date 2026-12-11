<script lang="ts">
  import { createListCollection } from "@ark-ui/svelte/listbox";
  import { Listbox, ListboxItem } from "../../src/listbox";

  let { defaultValue }: { defaultValue?: string[] } = $props();

  const collection = createListCollection({
    items: [
      { label: "React", value: "react" },
      { label: "Vue", value: "vue" },
    ],
  });
</script>

<Listbox {collection} {defaultValue}>
  {#each collection.items as item (item.value)}
    <ListboxItem {item}>{item.label}</ListboxItem>
  {/each}
</Listbox>
