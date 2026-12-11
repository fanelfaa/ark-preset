<script lang="ts">
  import { ScrollArea, type ScrollAreaContentProps } from "@ark-ui/svelte/scroll-area";

  let { ref = $bindable(null), children, ...rest }: ScrollAreaContentProps = $props();
</script>

<ScrollArea.Content bind:ref {...rest}>
  {@render children?.()}
</ScrollArea.Content>
