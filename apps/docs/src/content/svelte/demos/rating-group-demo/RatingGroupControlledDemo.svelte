<script lang="ts">
  import { RatingGroup } from "@ark-preset/svelte";

  let value = $state(3);
</script>

<div>
  <p class="text-sm text-muted-foreground mb-2">Value: {value}</p>
  <RatingGroup count={5} bind:value />
</div>
