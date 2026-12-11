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

<div>
  <p class="text-sm text-muted-foreground mb-2">Horizontal orientation</p>
  <Listbox collection={frameworks} orientation="horizontal">
    {#each frameworks.items as item (item.value)}
      <ListboxItem {item}>{item.label}</ListboxItem>
    {/each}
  </Listbox>
</div>

