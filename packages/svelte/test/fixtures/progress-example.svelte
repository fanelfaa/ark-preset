<script lang="ts">
  import { Progress, ProgressLabel, ProgressTrack, ProgressValueText } from "../../src/progress";

  let { value, class: className, label = "Loading" }: { value: number | null; class?: string; label?: string } =
    $props();
</script>

<Progress {value} class={className}>
  <ProgressLabel>{label}</ProgressLabel>
  <ProgressTrack />
  <ProgressValueText />
</Progress>
