<script lang="ts">
  import { Progress, ProgressLabel, ProgressTrack, ProgressValueText } from "@ark-preset/svelte";
</script>

<Progress value={65} class="space-y-2">
  <ProgressLabel>Loading</ProgressLabel>
  <ProgressTrack />
  <ProgressValueText />
</Progress>
