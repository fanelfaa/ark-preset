<script lang="ts">
  import { SegmentGroupBase } from "@ark-preset/svelte";
  import { useSegmentGroup } from "@ark-ui/svelte/segment-group";

  const frameworks = ["React", "Solid", "Vue"];

  const id = $props.id();

  const segmentGroup = useSegmentGroup({ id, defaultValue: "React" });
</script>

<div class="space-y-4">
  <p class="text-sm text-muted-foreground">Selected: {segmentGroup().value}</p>
  <SegmentGroupBase.RootProvider value={segmentGroup}>
    <SegmentGroupBase.Indicator />
    {#each frameworks as framework (framework)}
      <SegmentGroupBase.Item value={framework}>
        <SegmentGroupBase.ItemText>{framework}</SegmentGroupBase.ItemText>
        <SegmentGroupBase.ItemControl />
        <SegmentGroupBase.ItemHiddenInput />
      </SegmentGroupBase.Item>
    {/each}
  </SegmentGroupBase.RootProvider>
</div>
