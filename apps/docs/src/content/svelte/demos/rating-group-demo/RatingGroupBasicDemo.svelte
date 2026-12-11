<script lang="ts">
  import { RatingGroup, RatingGroupLabel } from "@ark-preset/svelte";
</script>

<RatingGroup count={5} defaultValue={3}>
  <RatingGroupLabel>Rate this</RatingGroupLabel>
</RatingGroup>
