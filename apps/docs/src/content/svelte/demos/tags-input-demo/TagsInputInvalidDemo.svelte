<script lang="ts">
  import { TagsInput } from "@ark-preset/svelte";
</script>

<div class="space-y-6">
  <div>
    <p class="text-sm text-muted-foreground mb-2">Invalid tags input</p>
    <TagsInput defaultValue={["Svelte", "Solid"]} label="Frameworks" invalid />
  </div>
</div>
