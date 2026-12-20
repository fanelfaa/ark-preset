<script lang="ts">
  import { createListCollection } from "@ark-ui/svelte/listbox";
  import { Listbox, ListboxItem } from "@ark-preset/svelte";

  const frameworks = createListCollection({
    items: [
      { label: "React", value: "react" },
      { label: "Solid", value: "solid" },
      { label: "Vue", value: "vue" },
    ],
  });
</script>

<Listbox disabled collection={frameworks}>
  {#each frameworks.items as item (item.value)}
    <ListboxItem {item}>{item.label}</ListboxItem>
  {/each}
</Listbox>

