<script lang="ts">
  import { SegmentGroup, SegmentGroupItem } from "@ark-preset/svelte";

  const frameworks = ["React", "Solid", "Vue"];
  let value = $state<string | null>("Solid");
</script>

<div class="space-y-4">
  <p class="text-sm text-muted-foreground">Selected: {value}</p>
  <SegmentGroup bind:value>
    {#each frameworks as framework (framework)}
      <SegmentGroupItem value={framework}>{framework}</SegmentGroupItem>
    {/each}
  </SegmentGroup>
</div>
