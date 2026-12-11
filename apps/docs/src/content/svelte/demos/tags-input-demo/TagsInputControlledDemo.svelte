<script lang="ts">
  import { TagsInput } from "@ark-preset/svelte";

  let value = $state(["Solid"]);
</script>

<div class="space-y-6">
  <div>
    <p class="text-sm text-muted-foreground mb-2">Tags: {value.join(", ")}</p>
    <TagsInput bind:value label="Frameworks" />
  </div>
</div>
