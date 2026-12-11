<script lang="ts">
  import { HoverCard, HoverCardTrigger, HoverCardContent } from "@ark-preset/svelte";
</script>

<HoverCard>
  <HoverCardTrigger>Hover me</HoverCardTrigger>
  <HoverCardContent useArrow>
    <div>Content displayed on hover</div>
  </HoverCardContent>
</HoverCard>
