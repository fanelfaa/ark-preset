<script lang="ts">
  import { Badge } from "@ark-preset/svelte";
</script>

<Badge variant="link">
  {#snippet asChild(props)}
    <a {...props()} href="#">Anchor Badge</a>
  {/snippet}
</Badge>
