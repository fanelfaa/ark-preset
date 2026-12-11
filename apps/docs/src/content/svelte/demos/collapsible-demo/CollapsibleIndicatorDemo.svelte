<script lang="ts">
  import {
    Collapsible,
    CollapsibleIndicator,
    CollapsibleTrigger,
    CollapsibleContent,
  } from "@ark-preset/svelte";
</script>

<Collapsible>
  <CollapsibleTrigger>
    Toggle Content
    <CollapsibleIndicator />
  </CollapsibleTrigger>
  <CollapsibleContent>
    <div class="pt-4 text-sm">The indicator automatically rotates when expanded.</div>
  </CollapsibleContent>
</Collapsible>
