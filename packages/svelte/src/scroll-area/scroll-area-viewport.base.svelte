<script lang="ts">
  import { ScrollArea, type ScrollAreaViewportProps } from "@ark-ui/svelte/scroll-area";
  import type { ClassValue } from "tailwind-variants";
  import { scrollAreaVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ScrollAreaViewportProps = $props();

  const styles = scrollAreaVariants();
</script>

<ScrollArea.Viewport bind:ref class={styles.viewport({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ScrollArea.Viewport>
