<script lang="ts">
  import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@ark-preset/svelte";
</script>

<Collapsible>
  <CollapsibleTrigger>Click to expand</CollapsibleTrigger>
  <CollapsibleContent>
    <div class="pt-4 text-sm">Hidden content goes here.</div>
  </CollapsibleContent>
</Collapsible>
