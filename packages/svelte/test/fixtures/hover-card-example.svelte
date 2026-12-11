<script lang="ts">
  import { HoverCard, HoverCardTrigger, HoverCardContent } from "../../src/hover-card";

  let { defaultOpen = false }: { defaultOpen?: boolean } = $props();
</script>

<HoverCard {defaultOpen}>
  <HoverCardTrigger>Hover me</HoverCardTrigger>
  <HoverCardContent>Content</HoverCardContent>
</HoverCard>
