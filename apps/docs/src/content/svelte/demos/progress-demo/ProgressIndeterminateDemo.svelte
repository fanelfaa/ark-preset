<script lang="ts">
  import { Progress, ProgressLabel, ProgressTrack } from "@ark-preset/svelte";
</script>

<Progress value={null}>
  <ProgressLabel>Loading...</ProgressLabel>
  <ProgressTrack />
</Progress>
