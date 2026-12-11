<script lang="ts">
  import type { ProgressTrackProps } from "@ark-ui/svelte/progress";
  import { ProgressBase } from "./progress.base";

  let { ref = $bindable(null), children, ...rest }: ProgressTrackProps = $props();
</script>

<ProgressBase.Track bind:ref {...rest}>
  <ProgressBase.Range />
  {@render children?.()}
</ProgressBase.Track>
