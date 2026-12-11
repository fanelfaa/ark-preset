<script lang="ts">
  import { SegmentGroup, SegmentGroupItem } from "@ark-preset/svelte";

  const frameworks = ["React", "Solid", "Vue"];
</script>

<div>
  <SegmentGroup defaultValue="React" variant="outline">
    {#each frameworks as framework (framework)}
      <SegmentGroupItem value={framework}>{framework}</SegmentGroupItem>
    {/each}
  </SegmentGroup>
</div>
