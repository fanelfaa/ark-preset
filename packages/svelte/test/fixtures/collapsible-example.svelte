<script lang="ts">
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleIndicator,
    CollapsibleContent,
  } from "../../src/collapsible";

  let { defaultOpen }: { defaultOpen?: boolean } = $props();
</script>

<Collapsible {defaultOpen}>
  <CollapsibleTrigger>Toggle<CollapsibleIndicator /></CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
