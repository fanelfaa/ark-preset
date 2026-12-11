<script lang="ts">
  import { RatingGroup, RatingGroupLabel } from "@ark-preset/svelte";
</script>

<RatingGroup count={5} defaultValue={4} disabled>
  <RatingGroupLabel>Rate this</RatingGroupLabel>
</RatingGroup>
