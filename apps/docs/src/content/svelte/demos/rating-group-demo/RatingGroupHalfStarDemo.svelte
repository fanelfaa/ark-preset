<script lang="ts">
  import { RatingGroup, RatingGroupLabel } from "@ark-preset/svelte";
</script>

<RatingGroup count={5} defaultValue={2.5} allowHalf>
  <RatingGroupLabel>Rate this</RatingGroupLabel>
</RatingGroup>
