<script lang="ts">
  import { ToggleGroupBase, ToggleGroupItem } from "@ark-preset/svelte";
  import { useToggleGroup } from "@ark-ui/svelte/toggle-group";

  const alignments = [
    { value: "left", label: "Left" },
    { value: "center", label: "Center" },
    { value: "right", label: "Right" },
  ];

  const id = $props.id();

  const toggleGroup = useToggleGroup({ id, defaultValue: ["left"] });
</script>

<div>
  <p class="text-sm text-muted-foreground">Selected: {toggleGroup().value.join(", ")}</p>
  <ToggleGroupBase.RootProvider value={toggleGroup}>
    {#each alignments as alignment (alignment.value)}
      <ToggleGroupItem value={alignment.value}>{alignment.label}</ToggleGroupItem>
    {/each}
  </ToggleGroupBase.RootProvider>
</div>
