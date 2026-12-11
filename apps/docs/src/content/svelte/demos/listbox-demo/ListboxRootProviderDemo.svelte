<script lang="ts">
  import { createListCollection, useListbox } from "@ark-ui/svelte/listbox";
  import { ListboxBase } from "@ark-preset/svelte";

  const frameworks = createListCollection({
    items: [
      { label: "React", value: "react" },
      { label: "Solid", value: "solid" },
      { label: "Vue", value: "vue" },
    ],
  });

  const id = $props.id();

  const listbox = useListbox({ id, collection: frameworks });
</script>

<ListboxBase.RootProvider value={listbox}>
  <ListboxBase.Content>
    {#each frameworks.items as item (item.value)}
      <ListboxBase.Item {item}>
        <ListboxBase.ItemText>{item.label}</ListboxBase.ItemText>
        <ListboxBase.ItemIndicator>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </ListboxBase.ItemIndicator>
      </ListboxBase.Item>
    {/each}
  </ListboxBase.Content>
</ListboxBase.RootProvider>
