<script lang="ts">
  import { useSelect, createListCollection } from "@ark-ui/svelte/select";
  import {
    SelectRootProvider,
    SelectLabel,
    SelectTrigger,
    SelectContent,
    SelectItem,
  } from "@ark-preset/svelte";

  const frameworks = createListCollection({
    items: [
      { label: "Vue", value: "vue" },
      { label: "React", value: "react" },
      { label: "Solid.js", value: "solid" },
      { label: "Svelte", value: "svelte" },
    ],
  });

  const id = $props.id();

  const select = useSelect({ id, collection: frameworks, defaultValue: ["vue"] });
</script>

<div class="space-y-4">
  <output class="block text-sm text-muted-foreground">Value: {select().value}</output>

  <SelectRootProvider value={select}>
    <SelectLabel>Framework</SelectLabel>
    <SelectTrigger placeholder="Select a framework" />
    <SelectContent>
      {#each frameworks.items as item (item.value)}
        <SelectItem {item}>{item.label}</SelectItem>
      {/each}
    </SelectContent>
  </SelectRootProvider>
</div>
