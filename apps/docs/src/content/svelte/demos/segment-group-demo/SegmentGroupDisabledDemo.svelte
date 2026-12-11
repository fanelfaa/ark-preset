<script lang="ts">
  import { SegmentGroup, SegmentGroupItem } from "@ark-preset/svelte";

  const frameworks = ["React", "Solid", "Vue"];
</script>

<div>
  <SegmentGroup defaultValue="React">
    {#each frameworks as framework (framework)}
      <SegmentGroupItem value={framework} disabled={framework === "Vue"}>
        {framework}
      </SegmentGroupItem>
    {/each}
  </SegmentGroup>
</div>
